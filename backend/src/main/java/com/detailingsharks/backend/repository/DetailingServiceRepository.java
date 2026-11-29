package com.detailingsharks.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.detailingsharks.backend.entity.DetailingService;

public interface DetailingServiceRepository
        extends JpaRepository<DetailingService, Long> {

}

//JpaRepository provides ready-made database operations.
//DetailingService represents our entity.
//Long represents the data type of its primary key (id).