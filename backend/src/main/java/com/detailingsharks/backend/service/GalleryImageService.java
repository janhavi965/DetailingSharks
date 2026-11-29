
package com.detailingsharks.backend.service;

import java.io.IOException;
import java.io.InputStream;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Locale;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.multipart.MultipartFile;

import com.detailingsharks.backend.entity.GalleryImage;
import com.detailingsharks.backend.repository.GalleryImageRepository;

@Service
public class GalleryImageService {

    private final GalleryImageRepository galleryImageRepository;

    private static final long MAX_FILE_SIZE = 5L * 1024 * 1024;

    // Constructor injection
    public GalleryImageService(
            GalleryImageRepository galleryImageRepository) {

        this.galleryImageRepository = galleryImageRepository;
    }

    // Upload car or bike image
    @Transactional
    public GalleryImage uploadImage(
            MultipartFile file, String category) {

        // Check whether file is empty
        if (file == null || file.isEmpty()) {
            throw new IllegalArgumentException(
                    "Please select an image to upload.");
        }

        // Check file size
        if (file.getSize() > MAX_FILE_SIZE) {
            throw new IllegalArgumentException(
                    "Image size must not exceed 5 MB.");
        }

        // Validate category
        if (category == null || category.isBlank()) {
            throw new IllegalArgumentException(
                    "Image category is required.");
        }

        String safeCategory = category.trim().toLowerCase(Locale.ROOT);

        if (!safeCategory.equals("cars")
                && !safeCategory.equals("bikes")) {

            throw new IllegalArgumentException(
                    "Category must be cars or bikes.");
        }

        // Validate image type and determine extension
        String contentType = file.getContentType();

        String extension;

        if ("image/jpeg".equalsIgnoreCase(contentType)) {
            extension = ".jpg";
        } else if ("image/png".equalsIgnoreCase(contentType)) {
            extension = ".png";
        } else if ("image/webp".equalsIgnoreCase(contentType)) {
            extension = ".webp";
        } else {
            throw new IllegalArgumentException(
                    "Only JPEG, PNG and WEBP images are allowed.");
        }

        // Get original image name
        String originalName = file.getOriginalFilename();

        if (originalName == null || originalName.isBlank()) {
            originalName = "image" + extension;
        }

        // Remove directory information from filename
        originalName = originalName.replace("\\", "/");

        originalName = originalName.substring(
                originalName.lastIndexOf("/") + 1);

        // Create upload directory
        Path uploadRoot = Paths.get("uploads")
                .toAbsolutePath()
                .normalize();

        Path categoryDirectory = uploadRoot
                .resolve(safeCategory)
                .normalize();

        try {
            Files.createDirectories(categoryDirectory);

            // Generate unique filename
            String newFileName = UUID.randomUUID() + extension;

            Path targetPath = categoryDirectory
                    .resolve(newFileName)
                    .normalize();

            // Save actual image
            try (InputStream inputStream = file.getInputStream()) {
                Files.copy(inputStream, targetPath);
            }

            // Save image details in MySQL
            GalleryImage galleryImage = new GalleryImage();

            galleryImage.setImageName(originalName);

            galleryImage.setCategory(safeCategory);

            galleryImage.setImagePath(
                    "/uploads/" + safeCategory + "/" + newFileName);

            return galleryImageRepository.save(galleryImage);

        } catch (IOException exception) {

            throw new IllegalStateException(
                    "Unable to upload image.", exception);
        }
    }

    // Retrieve all gallery images
    @Transactional(readOnly = true)
    public List<GalleryImage> getAllImages() {
        return galleryImageRepository.findAll();
    }

    public void deleteImage(Long id) {

    GalleryImage image = galleryImageRepository.findById(id)
            .orElseThrow(() ->
                    new IllegalArgumentException("Image not found with ID: " + id));

    galleryImageRepository.delete(image);
}
}

