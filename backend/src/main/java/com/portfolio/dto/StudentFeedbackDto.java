package com.portfolio.dto;

import java.time.LocalDateTime;

public class StudentFeedbackDto {
    private Long id;
    private String studentName;
    private String classMode;
    private Integer rating;
    private String feedbackText;
    private Boolean isPlaceholder;
    private LocalDateTime createdAt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public String getClassMode() { return classMode; }
    public void setClassMode(String classMode) { this.classMode = classMode; }
    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }
    public String getFeedbackText() { return feedbackText; }
    public void setFeedbackText(String feedbackText) { this.feedbackText = feedbackText; }
    public Boolean getIsPlaceholder() { return isPlaceholder; }
    public void setIsPlaceholder(Boolean isPlaceholder) { this.isPlaceholder = isPlaceholder; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}
