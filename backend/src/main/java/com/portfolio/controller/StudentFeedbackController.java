package com.portfolio.controller;

import com.portfolio.dto.StudentFeedbackDto;
import com.portfolio.dto.StudentFeedbackRequest;
import com.portfolio.service.StudentFeedbackService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/feedback")
public class StudentFeedbackController {

    private final StudentFeedbackService feedbackService;

    public StudentFeedbackController(StudentFeedbackService feedbackService) {
        this.feedbackService = feedbackService;
    }

    @GetMapping
    public ResponseEntity<List<StudentFeedbackDto>> getAllFeedback() {
        return ResponseEntity.ok(feedbackService.getAllFeedback());
    }

    @PostMapping
    public ResponseEntity<StudentFeedbackDto> createFeedback(@Valid @RequestBody StudentFeedbackRequest request) {
        return ResponseEntity.status(HttpStatus.CREATED).body(feedbackService.createFeedback(request));
    }
}
