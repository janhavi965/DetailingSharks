
package com.detailingsharks.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.detailingsharks.backend.entity.Booking;
import com.detailingsharks.backend.entity.DetailingService;
import com.detailingsharks.backend.repository.BookingRepository;
import com.detailingsharks.backend.repository.DetailingServiceRepository;

import jakarta.persistence.EntityNotFoundException;

@Service
public class BookingService {

    private final BookingRepository bookingRepository;
    private final DetailingServiceRepository detailingServiceRepository;

    // Constructor injection
    public BookingService(
            BookingRepository bookingRepository,
            DetailingServiceRepository detailingServiceRepository) {

        this.bookingRepository = bookingRepository;
        this.detailingServiceRepository = detailingServiceRepository;
    }

    // Create a customer booking
    @Transactional
    public Booking createBooking(Booking booking) {

        // Verify that the selected detailing service exists
        DetailingService selectedService =
                detailingServiceRepository.findById(booking.getServiceId())
                        .orElseThrow(() ->
                                new EntityNotFoundException(
                                        "Detailing service not found with ID: "
                                                + booking.getServiceId()));

        // Check whether the service is active
        if (!selectedService.isActive()) {
            throw new IllegalArgumentException(
                    "The selected detailing service is not available.");
        }

        // Set the default booking status
        booking.setStatus("PENDING");

        return bookingRepository.save(booking);
    }

    // Retrieve all customer bookings
    @Transactional(readOnly = true)
    public List<Booking> getAllBookings() {

        return bookingRepository.findAll();
    }

    // Retrieve a booking by ID
    @Transactional(readOnly = true)
    public Booking getBookingById(Long id) {

        return bookingRepository.findById(id)
                .orElseThrow(() ->
                        new EntityNotFoundException(
                                "Booking not found with ID: " + id));
    }

    // Update customer booking status
    @Transactional
    public Booking updateBookingStatus(Long id, String status) {

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() ->
                        new EntityNotFoundException(
                                "Booking not found with ID: " + id));

        if (status == null) {
            throw new IllegalArgumentException(
                    "Booking status is required.");
        }

        String newStatus = status.trim().toUpperCase();

        if (!newStatus.equals("CONFIRMED")
                && !newStatus.equals("REJECTED")) {

            throw new IllegalArgumentException(
                    "Status must be CONFIRMED or REJECTED.");
        }

        booking.setStatus(newStatus);

        return bookingRepository.save(booking);
    }

    // Delete customer booking
    @Transactional
    public void deleteBooking(Long id) {

        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() ->
                        new EntityNotFoundException(
                                "Booking not found with ID: " + id));

        bookingRepository.delete(booking);
    }
}
