# Cinematic Musician Portfolio Website — Richard Sornaraj A

A full-stack, cinematic musician portfolio and keyboard instruction web application featuring a full-screen 3D piano keyboard animation hero, luxury editorial biography, interactive audio player, dedicated class booking page (`/book-class`), Spring Boot REST API with SMTP email notifications, and MySQL persistence.

## Project Structure

```text
Keyboard/
├── images/                      # Original untouched piano reference frames (frame_001.png..frame_010.png)
├── database/
│   └── schema.sql               # MySQL database & table definitions (artist, music, class_bookings)
├── backend/                     # Java Spring Boot 3.3.5 REST API (Maven)
│   ├── pom.xml
│   └── src/main/
│       ├── java/com/portfolio/
│       │   ├── config/          # CORS & DataInitializer
│       │   ├── controller/      # REST controllers (/api/artist, /api/music, /api/bookings)
│       │   ├── dto/             # Request/Response DTOs with Jakarta validation
│       │   ├── entity/          # JPA entities (Artist, MusicTrack, ClassBooking)
│       │   ├── exception/       # Global @RestControllerAdvice error handler
│       │   ├── repository/      # Spring Data JPA repositories
│       │   └── service/         # ArtistService, MusicService, ClassBookingService, EmailNotificationService
│       └── resources/
│           ├── application.properties
│           └── schema.sql
├── frontend/                    # React.js + Vite + React Router + Standard CSS3 + Framer Motion
│   ├── public/
│   │   ├── videos/piano-animation-clean.mp4   # Watermark-free 1080p 30fps seamless piano loop
│   │   ├── images/                            # Clean piano stills derived from Keyboard/images/
│   │   └── audio/                             # Editable placeholder WAV audio previews
│   └── src/
│       ├── components/          # Navbar, Hero, About, Music, MusicPlayer, Footer
│       ├── hooks/               # usePortfolioData, useActiveSection
│       ├── pages/               # HomePage, BookClassPage
│       ├── services/            # Axios API client
│       └── styles/              # variables.css, global.css, animations.css, responsive.css
└── .env.example
```

## Features

- **Hero Section**: Full-screen looping watermark-free 3D piano animation (`100vh`) with `EXPLORE MY MUSIC` and `BOOK A CLASS` CTAs.
- **About (`Richard Sornaraj A`)**: Editorial biography showcasing **15 years of keyboard playing experience**, **online & offline classes**, and a **free 20-minute demo session**.
- **Music Portfolio**: Track showcase with interactive play/pause, seekable progress bar, duration, and volume controls.
- **Dedicated Class Booking Page (`/book-class`)**:
  - Student Name, Email, Phone/WhatsApp, **Class Mode Dropdown (`Online` / `Offline`)**, Session Type (`Free 20-Min Demo` / `Regular Keyboard Class`), Preferred Schedule, and Musical Goals.
  - Persists bookings in MySQL (`class_bookings`) and emails the artist via Spring Boot Mail (`JavaMailSender`).

## Environment Configuration

Configure MySQL and SMTP credentials using environment variables (see `.env.example`):

```env
SERVER_PORT=8080
DB_HOST=localhost
DB_PORT=3306
DB_NAME=musician_portfolio
DB_USERNAME=root
DB_PASSWORD=your_mysql_password_here
CORS_ALLOWED_ORIGINS=http://localhost:5173,http://127.0.0.1:5173

# Artist Notification Email (SMTP)
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USERNAME=your_smtp_email@gmail.com
MAIL_PASSWORD=your_smtp_app_password
ARTIST_NOTIFICATION_EMAIL=richard_artist_email@example.com
MAIL_FROM=your_smtp_email@gmail.com
```

## Running the Application

### Backend (Spring Boot)

```bash
cd backend
mvn spring-boot:run
```

### Frontend (React + Vite)

```bash
cd frontend
npm install
npm run dev
```

Open `http://localhost:5173` for the portfolio and `http://localhost:5173/book-class` for keyboard class booking.
