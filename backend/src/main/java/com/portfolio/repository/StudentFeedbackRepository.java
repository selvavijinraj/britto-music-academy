package com.portfolio.repository;

import com.portfolio.entity.StudentFeedback;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface StudentFeedbackRepository extends JpaRepository<StudentFeedback, Long> {
    List<StudentFeedback> findAllByOrderByCreatedAtDesc();

    List<StudentFeedback> findByIsPlaceholderFalseOrderByCreatedAtDesc();

    List<StudentFeedback> findByIsPlaceholderTrue();
}
