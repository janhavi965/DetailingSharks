package com.detailingsharks.backend.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.PrePersist;
import jakarta.persistence.Table;

@Entity 
@Table (name ="gallery_images")
public class GalleryImage {
  
  @Id 
  @GeneratedValue (strategy = GenerationType.IDENTITY)
  private Long id;

  @Column (name = "image_name", nullable = false, length =225)
  private String imageName;

  @Column (name = "image_path", nullable = false, length = 500)
  private String imagePath;

  @Column (nullable = false, length = 50)
  private String category;

  @Column (name = "uploaded_at")
  private LocalDateTime uploadedAt;

  //Default Constructor
  public  GalleryImage(){

  }
  // Set upload date automatically
  @PrePersist
   public void setUploadDate() {
      this.uploadedAt = LocalDateTime.now();
    }

     // Getters and Setters

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getImageName() {
        return imageName;
    }

    public void setImageName(String imageName) {
        this.imageName = imageName;
    }

    public String getImagePath() {
        return imagePath;
    }

    public void setImagePath(String imagePath) {
        this.imagePath = imagePath;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public LocalDateTime getUploadedAt() {
        return uploadedAt;
    }

    public void setUploadedAt(LocalDateTime uploadedAt) {
        this.uploadedAt = uploadedAt;
    }
}
