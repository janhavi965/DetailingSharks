package com.detailingsharks.backend.controller;

import java.util.List;
import java.util.Map;


import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.detailingsharks.backend.entity.GalleryImage;
import com.detailingsharks.backend.service.GalleryImageService;
import org.springframework.http.MediaType;


@RestController 
@RequestMapping ("/api/gallery")
@CrossOrigin (origins = "http://localhost:5173")
public class GalleryImageController {
  
  private final GalleryImageService galleryImageService;

  //Constructor injection
  public GalleryImageController(
    GalleryImageService galleryImageService){
      this.galleryImageService = galleryImageService;
    }
  
    //1.POST : Upload car or bike images
    @PostMapping (
      value = "/upload",
      consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    public ResponseEntity<GalleryImage>uploadImage(
      @RequestParam ("file")MultipartFile file,
      @RequestParam ("category")String category){

      GalleryImage savedImage = galleryImageService.uploadImage(file, category);

      return ResponseEntity.status(HttpStatus.CREATED)
      .body(savedImage);
      }

      // 2. GET: Retrieve all gallery images
      @GetMapping 
      public ResponseEntity<List<GalleryImage>>getAllImages(){
        return ResponseEntity.ok(
          galleryImageService.getAllImages());
         }

         // 3. DELETE: Delete gallery image by ID
@DeleteMapping("/{id}")
public ResponseEntity<Map<String, String>> deleteImage(
        @PathVariable Long id) {

    galleryImageService.deleteImage(id);

    return ResponseEntity.ok(
            Map.of("message", "Gallery image deleted successfully.")
    );
}
      //HANDLE INVALID UPLOAD REQUESTS
      @ExceptionHandler (IllegalArgumentException.class)
      public ResponseEntity<Map<String, String>> handleBadRequest(
        IllegalArgumentException exception){
         
          return ResponseEntity.badRequest()
            .body(Map.of("error",exception.getMessage()));
        }
       
          // Handle file storage errors
    @ExceptionHandler(IllegalStateException.class)
    public ResponseEntity<Map<String, String>> handleUploadError(
            IllegalStateException exception) {

        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                .body(Map.of("error", "Unable to upload image."));
    }
      
      
    
}
