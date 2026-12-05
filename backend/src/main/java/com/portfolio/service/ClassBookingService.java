package com.portfolio.service;

import com.portfolio.dto.ClassBookingRequest;
import com.portfolio.dto.ClassBookingResponse;
import com.portfolio.entity.BookingStatus;
import com.portfolio.entity.ClassBooking;
import com.portfolio.repository.ClassBookingRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ClassBookingService {

    private final ClassBookingRepository classBookingRepository;
    private final EmailNotificationService emailNotificationService;

    public ClassBookingService(
            ClassBookingRepository classBookingRepository,
            EmailNotificationService emailNotificationService) {
        this.classBookingRepository = classBookingRepository;
        this.emailNotificationService = emailNotificationService;
    }

    @Transactional
    public ClassBookingResponse createBooking(ClassBookingRequest request) {
        ClassBooking booking = new ClassBooking();
        booking.setStudentName(request.getStudentName().trim());
        booking.setStudentEmail(request.getStudentEmail().trim());
        booking.setPhone(request.getPhone().trim());
        booking.setClassMode(request.getClassMode());
        booking.setSessionType(request.getSessionType().trim());
        booking.setSyllabus(trimOrNull(request.getSyllabus()));
        booking.setPreferredSchedule(trimOrNull(request.getPreferredSchedule()));
        booking.setMessage(trimOrNull(request.getMessage()));
        booking.setStatus(BookingStatus.NEW);
        booking.setEmailNotificationStatus("PENDING");

        ClassBooking saved = classBookingRepository.save(booking);
        String emailStatus = emailNotificationService.sendBookingNotificationToArtist(saved);
        saved.setEmailNotificationStatus(emailStatus);
        saved = classBookingRepository.save(saved);

        return toResponse(saved);
    }

    @Transactional(readOnly = true)
    public List<ClassBookingResponse> getAllBookings() {
        return classBookingRepository.findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    private String trimOrNull(String value) {
        if (value == null) return null;
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private ClassBookingResponse toResponse(ClassBooking entity) {
        ClassBookingResponse dto = new ClassBookingResponse();
        dto.setId(entity.getId());
        dto.setStudentName(entity.getStudentName());
        dto.setStudentEmail(entity.getStudentEmail());
        dto.setPhone(entity.getPhone());
        dto.setClassMode(entity.getClassMode().name());
        dto.setSessionType(entity.getSessionType());
        dto.setSyllabus(entity.getSyllabus());
        dto.setPreferredSchedule(entity.getPreferredSchedule());
        dto.setMessage(entity.getMessage());
        dto.setEmailNotificationStatus(entity.getEmailNotificationStatus());
        dto.setStatus(entity.getStatus().name());
        dto.setCreatedAt(entity.getCreatedAt());

        String modeLabel = entity.getClassMode().name().equals("ONLINE") ? "Online" : "Offline";
        if ("SENT".equals(entity.getEmailNotificationStatus())) {
            dto.setConfirmationMessage(String.format(
                    "Thank you, %s. Your %s (%s) booking is confirmed and Richard Sornaraj A has been notified via email.",
                    entity.getStudentName(), entity.getSessionType(), modeLabel));
        } else {
            dto.setConfirmationMessage(String.format(
                    "Thank you, %s. Your %s (%s) booking has been saved (ID #%d). Note: SMTP email dispatch requires MAIL_USERNAME, MAIL_PASSWORD, and ARTIST_NOTIFICATION_EMAIL to be configured on the server.",
                    entity.getStudentName(), entity.getSessionType(), modeLabel, entity.getId()));
        }
        return dto;
    }
}
