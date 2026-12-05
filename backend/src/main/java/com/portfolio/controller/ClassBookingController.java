package com.portfolio.controller;

import com.portfolio.dto.ClassBookingRequest;
import com.portfolio.dto.ClassBookingResponse;
import com.portfolio.security.RequireAdmin;
import com.portfolio.service.ClassBookingService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/bookings")
public class ClassBookingController {

    private final ClassBookingService classBookingService;

    public ClassBookingController(ClassBookingService classBookingService) {
        this.classBookingService = classBookingService;
    }

    @PostMapping
    public ResponseEntity<ClassBookingResponse> createBooking(@Valid @RequestBody ClassBookingRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(classBookingService.createBooking(request));
    }

    @GetMapping
    @RequireAdmin
    public ResponseEntity<List<ClassBookingResponse>> getAllBookings() {
        return ResponseEntity.ok(classBookingService.getAllBookings());
    }
}
