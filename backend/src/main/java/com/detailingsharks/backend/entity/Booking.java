package com.detailingsharks.backend.entity;

import java.beans.BeanProperty;
import java.time.LocalDate;
import java.time.LocalTime;

import jakarta.annotation.Generated;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import jakarta.validation.constraints.FutureOrPresent;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;

@Entity 
@Table (name="bookings")
public class Booking {
  
  @Id 
  @GeneratedValue (strategy = GenerationType.IDENTITY)
  private Long id;

  @NotBlank(message = "Customer name is required")
  @Column(name ="customer_name",nullable = false, length=120)
  private String customerName;

  @NotBlank (message ="Phone number is required")
  @Pattern (regexp = "^[0-9]{10}$",
    message = "Phone number must contain 10 digits")
  @Column(name = "phone number", nullable = false, length = 10)
  private String phoneNumber;

  @NotNull(message = "Service ID is required")
  @Column (name="service_id", nullable = false)
  private Long serviceId;

  @NotNull(message = "Appointment date is required")
  @FutureOrPresent(message = "Appointment date cannot be in the past")
  @Column(name = "appointment_date", nullable = false)
  private LocalDate appointmentDate;
  
  @NotNull(message = "Appointment time is required")
  @Column(name = "appointment_time", nullable = false)
  private LocalTime appointmentTime;

  @Column(length = 500)
  private String notes;

  @Column(nullable = false, length = 20)
  private String status = "PENDING";

  //Default constructor
  public Booking(){

  }
  //Getter and Setter
  public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getCustomerName() {
        return customerName;
    }

    public void setCustomerName(String customerName) {
        this.customerName = customerName;
    }

    public String getPhoneNumber() {
        return phoneNumber;
    }

    public void setPhoneNumber(String phoneNumber) {
        this.phoneNumber = phoneNumber;
    }

    public Long getServiceId() {
        return serviceId;
    }

    public void setServiceId(Long serviceId) {
        this.serviceId = serviceId;
    }

    public LocalDate getAppointmentDate() {
        return appointmentDate;
    }

    public void setAppointmentDate(LocalDate appointmentDate) {
        this.appointmentDate = appointmentDate;
    }

    public LocalTime getAppointmentTime() {
        return appointmentTime;
    }

    public void setAppointmentTime(LocalTime appointmentTime) {
        this.appointmentTime = appointmentTime;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}


