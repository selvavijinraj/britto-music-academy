package com.portfolio.service;

import com.portfolio.dto.StudentFeedbackDto;
import com.portfolio.dto.StudentFeedbackRequest;
import com.portfolio.entity.StudentFeedback;
import com.portfolio.repository.StudentFeedbackRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class StudentFeedbackService {

    private final StudentFeedbackRepository feedbackRepository;

    public StudentFeedbackService(StudentFeedbackRepository feedbackRepository) {
        this.feedbackRepository = feedbackRepository;
    }

    @Transactional(readOnly = true)
    public List<StudentFeedbackDto> getAllFeedback() {
        return feedbackRepository.findByIsPlaceholderFalseOrderByCreatedAtDesc()
                .stream()
                .map(this::toDto)
                .toList();
    }

    @Transactional
    public StudentFeedbackDto createFeedback(StudentFeedbackRequest request) {
        StudentFeedback entity = new StudentFeedback();
        entity.setStudentName(request.getStudentName().trim());
        entity.setClassMode(request.getClassMode());
        entity.setRating(request.getRating());
        entity.setFeedbackText(request.getFeedbackText().trim());
        entity.setIsPlaceholder(Boolean.FALSE);

        return toDto(feedbackRepository.save(entity));
    }

    private StudentFeedbackDto toDto(StudentFeedback entity) {
        StudentFeedbackDto dto = new StudentFeedbackDto();
        dto.setId(entity.getId());
        dto.setStudentName(entity.getStudentName());
        dto.setClassMode(entity.getClassMode().name());
        dto.setRating(entity.getRating());
        dto.setFeedbackText(entity.getFeedbackText());
        dto.setIsPlaceholder(entity.getIsPlaceholder());
        dto.setCreatedAt(entity.getCreatedAt());
        return dto;
    }
}
