package com.portfolio.service;

import com.portfolio.entity.Artist;
import com.portfolio.entity.ClassBooking;
import com.portfolio.entity.ContactMessage;
import com.portfolio.repository.ArtistRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;

@Service
public class EmailNotificationService {

    private static final Logger log = LoggerFactory.getLogger(EmailNotificationService.class);

    private final ObjectProvider<JavaMailSender> mailSenderProvider;
    private final ArtistRepository artistRepository;

    @Value("${spring.mail.username:}")
    private String mailUsername;

    @Value("${spring.mail.password:}")
    private String mailPassword;

    @Value("${app.mail.artist-email:}")
    private String configuredArtistEmail;

    @Value("${app.mail.from-email:noreply@musician-portfolio.local}")
    private String fromEmail;

    public EmailNotificationService(
            ObjectProvider<JavaMailSender> mailSenderProvider,
            ArtistRepository artistRepository) {
        this.mailSenderProvider = mailSenderProvider;
        this.artistRepository = artistRepository;
    }

    public String sendBookingNotificationToArtist(ClassBooking booking) {
        String recipientEmail = resolveArtistEmail();
        JavaMailSender mailSender = mailSenderProvider.getIfAvailable();

        if (mailSender == null || !StringUtils.hasText(mailUsername) || !StringUtils.hasText(mailPassword)) {
            log.warn(
                    "SMTP credentials (MAIL_USERNAME / MAIL_PASSWORD) are not configured. "
                    + "Skipping live email delivery to {} for booking #{}.",
                    recipientEmail,
                    booking.getId());
            return "SKIPPED_SMTP_NOT_CONFIGURED";
        }

        if (!StringUtils.hasText(recipientEmail) || recipientEmail.endsWith(".example")) {
            log.warn(
                    "Artist notification email is still a placeholder ({}). Skipping SMTP delivery for booking #{}.",
                    recipientEmail,
                    booking.getId());
            return "SKIPPED_PLACEHOLDER_ARTIST_EMAIL";
        }

        try {
            SimpleMailMessage mail = new SimpleMailMessage();
            mail.setFrom(StringUtils.hasText(fromEmail) ? fromEmail : mailUsername);
            mail.setTo(recipientEmail);
            mail.setReplyTo(booking.getStudentEmail());
            mail.setSubject(String.format(
                    "New %s Keyboard Class Booking — %s (%s)",
                    booking.getClassMode().name(),
                    booking.getStudentName(),
                    booking.getSessionType()));

            String body = String.format(
                    "Hello Richard Sornaraj A,%n%n"
                    + "You have received a new keyboard class booking:%n%n"
                    + "Booking ID: #%d%n"
                    + "Student Name: %s%n"
                    + "Student Email: %s%n"
                    + "Phone / WhatsApp: %s%n"
                    + "Class Mode: %s%n"
                    + "Session Type: %s%n"
                    + "Syllabus / Board: %s%n"
                    + "Preferred Schedule: %s%n"
                    + "Notes:%n%s%n%n"
                    + "Reply directly to this email to contact %s.",
                    booking.getId(),
                    booking.getStudentName(),
                    booking.getStudentEmail(),
                    booking.getPhone(),
                    booking.getClassMode().name(),
                    booking.getSessionType(),
                    StringUtils.hasText(booking.getSyllabus())
                            ? booking.getSyllabus()
                            : "Not specified",
                    StringUtils.hasText(booking.getPreferredSchedule())
                            ? booking.getPreferredSchedule()
                            : "Not specified",
                    StringUtils.hasText(booking.getMessage())
                            ? booking.getMessage()
                            : "No additional notes provided.",
                    booking.getStudentName());

            mail.setText(body);
            mailSender.send(mail);
            log.info("Sent booking notification email to {} for booking #{}", recipientEmail, booking.getId());
            return "SENT";
        } catch (Exception ex) {
            log.error("Failed to send booking notification email for booking #{}: {}", booking.getId(), ex.getMessage());
            return "FAILED";
        }
    }

    public String sendContactNotificationToArtist(ContactMessage contact) {
        String recipientEmail = resolveArtistEmail();
        JavaMailSender mailSender = mailSenderProvider.getIfAvailable();

        if (mailSender == null || !StringUtils.hasText(mailUsername) || !StringUtils.hasText(mailPassword)) {
            log.warn("SMTP credentials not configured. Skipping contact email notification for #{}", contact.getId());
            return "SKIPPED_SMTP_NOT_CONFIGURED";
        }

        if (!StringUtils.hasText(recipientEmail) || recipientEmail.endsWith(".example")) {
            log.warn("Artist notification email is placeholder ({}). Skipping contact email for #{}", recipientEmail, contact.getId());
            return "SKIPPED_PLACEHOLDER_ARTIST_EMAIL";
        }

        try {
            SimpleMailMessage mail = new SimpleMailMessage();
            mail.setFrom(StringUtils.hasText(fromEmail) ? fromEmail : mailUsername);
            mail.setTo(recipientEmail);
            mail.setReplyTo(contact.getEmail());
            mail.setSubject("New Portfolio Contact Inquiry from " + contact.getName());
            mail.setText(String.format(
                    "Hello Richard Sornaraj A,%n%n"
                    + "You received a new inquiry via the Contact page:%n%n"
                    + "Name: %s%n"
                    + "Email: %s%n"
                    + "Phone: %s%n"
                    + "Message:%n%s%n",
                    contact.getName(),
                    contact.getEmail(),
                    StringUtils.hasText(contact.getPhone()) ? contact.getPhone() : "Not provided",
                    contact.getMessage()));
            mailSender.send(mail);
            return "SENT";
        } catch (Exception ex) {
            log.error("Failed to send contact notification email #{}: {}", contact.getId(), ex.getMessage());
            return "FAILED";
        }
    }

    private String resolveArtistEmail() {
        if (StringUtils.hasText(configuredArtistEmail)) {
            return configuredArtistEmail.trim();
        }
        return artistRepository.findAll().stream()
                .findFirst()
                .map(Artist::getEmail)
                .orElse("");
    }
}
