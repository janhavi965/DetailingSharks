package com.detailingsharks.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.detailingsharks.backend.entity.Booking;

public interface BookingRepository extends JpaRepository<Booking, Long> {

}

