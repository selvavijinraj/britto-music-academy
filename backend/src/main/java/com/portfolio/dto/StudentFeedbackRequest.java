package com.portfolio.dto;

import com.portfolio.entity.ClassMode;
import jakarta.validation.constraints.*;

public class StudentFeedbackRequest {

    @NotBlank(message = "Student name is required")
    @Size(min = 2, max = 120, message = "Name must be between 2 and 120 characters")
    private String studentName;

    @NotNull(message = "Please select Online or Offline mode")
    private ClassMode classMode;

    @NotNull(message = "Rating is required")
    @Min(value = 1, message = "Rating must be at least 1")
    @Max(value = 5, message = "Rating must be at most 5")
    private Integer rating;

    @NotBlank(message = "Feedback message is required")
    @Size(min = 10, max = 1500, message = "Feedback must be between 10 and 1500 characters")
    private String feedbackText;

    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public ClassMode getClassMode() { return classMode; }
    public void setClassMode(ClassMode classMode) { this.classMode = classMode; }
    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }
    public String getFeedbackText() { return feedbackText; }
    public void setFeedbackText(String feedbackText) { this.feedbackText = feedbackText; }
}
