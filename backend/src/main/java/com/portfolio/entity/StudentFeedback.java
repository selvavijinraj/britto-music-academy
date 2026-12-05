package com.portfolio.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "student_feedback")
public class StudentFeedback {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "student_name", nullable = false, length = 120)
    private String studentName;

    @Enumerated(EnumType.STRING)
    @Column(name = "class_mode", nullable = false, length = 20)
    private ClassMode classMode;

    @Column(nullable = false)
    private Integer rating = 5;

    @Column(name = "feedback_text", nullable = false, columnDefinition = "TEXT")
    private String feedbackText;

    @Column(name = "is_placeholder", nullable = false)
    private Boolean isPlaceholder = Boolean.FALSE;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        if (this.rating == null) {
            this.rating = 5;
        }
        if (this.isPlaceholder == null) {
            this.isPlaceholder = Boolean.FALSE;
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public ClassMode getClassMode() { return classMode; }
    public void setClassMode(ClassMode classMode) { this.classMode = classMode; }
    public Integer getRating() { return rating; }
    public void setRating(Integer rating) { this.rating = rating; }
    public String getFeedbackText() { return feedbackText; }
    public void setFeedbackText(String feedbackText) { this.feedbackText = feedbackText; }
    public Boolean getIsPlaceholder() { return isPlaceholder; }
    public void setIsPlaceholder(Boolean isPlaceholder) { this.isPlaceholder = isPlaceholder; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
