
package com.detailingsharks.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.detailingsharks.backend.entity.GalleryImage;

public interface GalleryImageRepository
        extends JpaRepository<GalleryImage, Long> {

}

