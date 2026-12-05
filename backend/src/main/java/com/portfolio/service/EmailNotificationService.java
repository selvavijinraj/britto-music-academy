package com.portfolio.service;

import com.fasterxml.jackson.databind.ObjectMapper;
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

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

@Service
public class EmailNotificationService {

    private static final Logger log = LoggerFactory.getLogger(EmailNotificationService.class);
    private static final String RESEND_API_URL = "https://api.resend.com/emails";

    private final ObjectProvider<JavaMailSender> mailSenderProvider;
    private final ArtistRepository artistRepository;
    private final ObjectMapper objectMapper;
    private final HttpClient httpClient;

    @Value("${spring.mail.username:}")
    private String mailUsername;

    @Value("${spring.mail.password:}")
    private String mailPassword;

    @Value("${app.mail.artist-email:}")
    private String configuredArtistEmail;

    @Value("${app.mail.from-email:noreply@musician-portfolio.local}")
    private String fromEmail;

    @Value("${app.mail.resend-api-key:}")
    private String resendApiKey;

    public EmailNotificationService(
            ObjectProvider<JavaMailSender> mailSenderProvider,
            ArtistRepository artistRepository,
            ObjectMapper objectMapper) {
        this.mailSenderProvider = mailSenderProvider;
        this.artistRepository = artistRepository;
        this.objectMapper = objectMapper;
        this.httpClient = HttpClient.newBuilder()
                .connectTimeout(Duration.ofSeconds(5))
                .build();
    }

    public String sendBookingNotificationToArtist(ClassBooking booking) {
        String subject = String.format(
                "New %s Keyboard Class Booking — %s (%s)",
                booking.getClassMode().name(),
                booking.getStudentName(),
                booking.getSessionType());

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
                orDefault(booking.getSyllabus(), "Not specified"),
                orDefault(booking.getPreferredSchedule(), "Not specified"),
                orDefault(booking.getMessage(), "No additional notes provided."),
                booking.getStudentName());

        return dispatchEmail(booking.getStudentEmail(), subject, body, "booking #" + booking.getId());
    }

    public String sendContactNotificationToArtist(ContactMessage contact) {
        String subject = "New Portfolio Contact Inquiry from " + contact.getName();
        String body = String.format(
                "Hello Richard Sornaraj A,%n%n"
                + "You received a new inquiry via the Contact page:%n%n"
                + "Name: %s%n"
                + "Email: %s%n"
                + "Phone: %s%n"
                + "Message:%n%s%n",
                contact.getName(),
                contact.getEmail(),
                orDefault(contact.getPhone(), "Not provided"),
                contact.getMessage());

        return dispatchEmail(contact.getEmail(), subject, body, "contact #" + contact.getId());
    }

    private String dispatchEmail(String replyTo, String subject, String body, String contextLabel) {
        String recipientEmail = resolveArtistEmail();
        if (!StringUtils.hasText(recipientEmail) || recipientEmail.endsWith(".example")) {
            log.warn(
                    "Artist notification email is still a placeholder ({}). Skipping email delivery for {}.",
                    recipientEmail,
                    contextLabel);
            return "SKIPPED_PLACEHOLDER_ARTIST_EMAIL";
        }

        if (StringUtils.hasText(resendApiKey)) {
            return sendViaResend(recipientEmail, replyTo, subject, body, contextLabel);
        }

        return sendViaSmtp(recipientEmail, replyTo, subject, body, contextLabel);
    }

    private String sendViaResend(
            String recipientEmail, String replyTo, String subject, String body, String contextLabel) {
        try {
            String sender = hasCustomDomainFromEmail()
                    ? fromEmail.trim()
                    : "Britto Music Academy <onboarding@resend.dev>";

            Map<String, Object> payload = new LinkedHashMap<>();
            payload.put("from", sender);
            payload.put("to", List.of(recipientEmail));
            if (StringUtils.hasText(replyTo)) {
                payload.put("reply_to", replyTo);
            }
            payload.put("subject", subject);
            payload.put("text", body);

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(RESEND_API_URL))
                    .timeout(Duration.ofSeconds(8))
                    .header("Authorization", "Bearer " + resendApiKey.trim())
                    .header("Content-Type", "application/json")
                    .POST(HttpRequest.BodyPublishers.ofString(objectMapper.writeValueAsString(payload)))
                    .build();

            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());
            if (response.statusCode() >= 200 && response.statusCode() < 300) {
                log.info("Sent {} email to {} via Resend", contextLabel, recipientEmail);
                return "SENT";
            }
            log.error(
                    "Resend API returned HTTP {} for {}: {}",
                    response.statusCode(),
                    contextLabel,
                    response.body());
            return "FAILED";
        } catch (Exception ex) {
            log.error("Failed to send {} via Resend HTTPS API: {}", contextLabel, ex.getMessage());
            return "FAILED";
        }
    }

    private String sendViaSmtp(
            String recipientEmail, String replyTo, String subject, String body, String contextLabel) {
        JavaMailSender mailSender = mailSenderProvider.getIfAvailable();
        if (mailSender == null || !StringUtils.hasText(mailUsername) || !StringUtils.hasText(mailPassword)) {
            log.warn(
                    "Email credentials (RESEND_API_KEY or MAIL_USERNAME / MAIL_PASSWORD) are not configured. "
                    + "Skipping email delivery to {} for {}.",
                    recipientEmail,
                    contextLabel);
            return "SKIPPED_SMTP_NOT_CONFIGURED";
        }

        try {
            SimpleMailMessage mail = new SimpleMailMessage();
            mail.setFrom(StringUtils.hasText(fromEmail) ? fromEmail : mailUsername);
            mail.setTo(recipientEmail);
            if (StringUtils.hasText(replyTo)) {
                mail.setReplyTo(replyTo);
            }
            mail.setSubject(subject);
            mail.setText(body);
            mailSender.send(mail);
            log.info("Sent {} notification email to {} via SMTP", contextLabel, recipientEmail);
            return "SENT";
        } catch (Exception ex) {
            log.error("Failed to send {} notification email: {}", contextLabel, ex.getMessage());
            return "FAILED";
        }
    }

    private boolean hasCustomDomainFromEmail() {
        return StringUtils.hasText(fromEmail)
                && !fromEmail.endsWith(".local")
                && !fromEmail.toLowerCase().endsWith("@gmail.com");
    }

    private String orDefault(String value, String fallback) {
        return StringUtils.hasText(value) ? value : fallback;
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
