package com.portfolio.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "class_bookings")
public class ClassBooking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "student_name", nullable = false, length = 120)
    private String studentName;

    @Column(name = "student_email", nullable = false, length = 180)
    private String studentEmail;

    @Column(nullable = false, length = 40)
    private String phone;

    @Enumerated(EnumType.STRING)
    @Column(name = "class_mode", nullable = false, length = 20)
    private ClassMode classMode;

    @Column(name = "session_type", nullable = false, length = 80)
    private String sessionType;

    @Column(length = 100)
    private String syllabus;

    @Column(name = "preferred_schedule", length = 160)
    private String preferredSchedule;

    @Column(columnDefinition = "TEXT")
    private String message;

    @Column(name = "email_notification_status", nullable = false, length = 40)
    private String emailNotificationStatus = "PENDING";

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 30)
    private BookingStatus status = BookingStatus.NEW;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        this.createdAt = LocalDateTime.now();
        if (this.status == null) {
            this.status = BookingStatus.NEW;
        }
        if (this.emailNotificationStatus == null) {
            this.emailNotificationStatus = "PENDING";
        }
    }

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getStudentName() { return studentName; }
    public void setStudentName(String studentName) { this.studentName = studentName; }
    public String getStudentEmail() { return studentEmail; }
    public void setStudentEmail(String studentEmail) { this.studentEmail = studentEmail; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public ClassMode getClassMode() { return classMode; }
    public void setClassMode(ClassMode classMode) { this.classMode = classMode; }
    public String getSessionType() { return sessionType; }
    public void setSessionType(String sessionType) { this.sessionType = sessionType; }
    public String getSyllabus() { return syllabus; }
    public void setSyllabus(String syllabus) { this.syllabus = syllabus; }
    public String getPreferredSchedule() { return preferredSchedule; }
    public void setPreferredSchedule(String preferredSchedule) { this.preferredSchedule = preferredSchedule; }
    public String getMessage() { return message; }
    public void setMessage(String message) { this.message = message; }
    public String getEmailNotificationStatus() { return emailNotificationStatus; }
    public void setEmailNotificationStatus(String emailNotificationStatus) {
        this.emailNotificationStatus = emailNotificationStatus;
    }
    public BookingStatus getStatus() { return status; }
    public void setStatus(BookingStatus status) { this.status = status; }
    public LocalDateTime getCreatedAt() { return createdAt; }
}
