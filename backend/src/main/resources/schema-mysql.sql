CREATE TABLE IF NOT EXISTS artist (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    tagline VARCHAR(200) NOT NULL,
    biography TEXT NOT NULL,
    musical_journey TEXT,
    creative_philosophy TEXT,
    musical_influences VARCHAR(500),
    experience_summary TEXT,
    achievements TEXT,
    profile_image VARCHAR(500),
    email VARCHAR(180) NOT NULL,
    instagram_url VARCHAR(500),
    youtube_url VARCHAR(500),
    spotify_url VARCHAR(500),
    soundcloud_url VARCHAR(500),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS student_feedback (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(120) NOT NULL,
    class_mode VARCHAR(20) NOT NULL,
    rating INT NOT NULL DEFAULT 5,
    feedback_text TEXT NOT NULL,
    is_placeholder BOOLEAN NOT NULL DEFAULT FALSE,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_feedback_created (created_at DESC),
    CONSTRAINT chk_feedback_mode CHECK (class_mode IN ('ONLINE', 'OFFLINE')),
    CONSTRAINT chk_feedback_rating CHECK (rating BETWEEN 1 AND 5)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS class_bookings (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    student_name VARCHAR(120) NOT NULL,
    student_email VARCHAR(180) NOT NULL,
    phone VARCHAR(40) NOT NULL,
    class_mode VARCHAR(20) NOT NULL,
    session_type VARCHAR(80) NOT NULL,
    syllabus VARCHAR(100),
    preferred_schedule VARCHAR(160),
    message TEXT,
    email_notification_status VARCHAR(40) NOT NULL DEFAULT 'PENDING',
    status VARCHAR(30) NOT NULL DEFAULT 'NEW',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_booking_mode_created (class_mode, created_at DESC),
    CONSTRAINT chk_booking_mode CHECK (class_mode IN ('ONLINE', 'OFFLINE')),
    CONSTRAINT chk_booking_status CHECK (status IN ('NEW', 'CONFIRMED', 'COMPLETED', 'CANCELLED'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS contact_messages (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    email VARCHAR(180) NOT NULL,
    phone VARCHAR(40),
    message TEXT NOT NULL,
    status VARCHAR(30) NOT NULL DEFAULT 'NEW',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    INDEX idx_contact_status_created (status, created_at DESC),
    CONSTRAINT chk_contact_status CHECK (status IN ('NEW', 'READ', 'REPLIED', 'ARCHIVED'))
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
