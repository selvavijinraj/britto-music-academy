package com.portfolio.service;

import com.portfolio.dto.ContactRequest;
import com.portfolio.dto.ContactResponse;
import com.portfolio.entity.ContactMessage;
import com.portfolio.entity.ContactStatus;
import com.portfolio.repository.ContactMessageRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ContactService {

    private final ContactMessageRepository contactMessageRepository;
    private final EmailNotificationService emailNotificationService;

    public ContactService(
            ContactMessageRepository contactMessageRepository,
            EmailNotificationService emailNotificationService) {
        this.contactMessageRepository = contactMessageRepository;
        this.emailNotificationService = emailNotificationService;
    }

    @Transactional
    public ContactResponse submitMessage(ContactRequest request) {
        ContactMessage entity = new ContactMessage();
        entity.setName(request.getName().trim());
        entity.setEmail(request.getEmail().trim());
        entity.setPhone(trimOrNull(request.getPhone()));
        entity.setMessage(request.getMessage().trim());
        entity.setStatus(ContactStatus.NEW);

        ContactMessage saved = contactMessageRepository.save(entity);
        emailNotificationService.sendContactNotificationToArtist(saved);

        ContactResponse response = new ContactResponse();
        response.setId(saved.getId());
        response.setName(saved.getName());
        response.setEmail(saved.getEmail());
        response.setPhone(saved.getPhone());
        response.setStatus(saved.getStatus().name());
        response.setCreatedAt(saved.getCreatedAt());
        response.setConfirmationMessage(
                "Thank you, " + saved.getName() + ". Your message has been received.");
        return response;
    }

    private String trimOrNull(String value) {
        if (value == null) return null;
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }
}
