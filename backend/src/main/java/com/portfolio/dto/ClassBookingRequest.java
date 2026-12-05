package com.portfolio.dto;

import com.portfolio.entity.ClassMode;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

public class ClassBookingRequest {

    @NotBlank(message = "Student name is required")
    @Size(min = 2, max = 120, message = "Name must be between 2 and 120 characters")
    private String studentName;

    @NotBlank(message = "Email address is required")
    @Email(message = "Please enter a valid email address")
    @Size(max = 180, message = "Email must not exceed 180 characters")
    private String studentEmail;

    @NotBlank(message = "Phone or WhatsApp number is required")
    @Size(min = 7, max = 40, message = "Phone number must be between 7 and 40 characters")
    private String phone;

    @NotNull(message = "Please select Online or Offline class mode")
    private ClassMode classMode;

    @NotBlank(message = "Please select a session type")
    @Size(max = 80, message = "Session type must not exceed 80 characters")
    private String sessionType;

    @Size(max = 100, message = "Syllabus must not exceed 100 characters")
    private String syllabus;

    @Size(max = 160, message = "Preferred schedule must not exceed 160 characters")
    private String preferredSchedule;

    @Size(max = 2000, message = "Message must not exceed 2000 characters")
    private String message;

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
}
