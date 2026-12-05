package com.portfolio.config;

import com.portfolio.entity.Artist;
import com.portfolio.entity.ClassMode;
import com.portfolio.entity.StudentFeedback;
import com.portfolio.repository.ArtistRepository;
import com.portfolio.repository.StudentFeedbackRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final ArtistRepository artistRepository;
    private final StudentFeedbackRepository feedbackRepository;

    public DataInitializer(
            ArtistRepository artistRepository,
            StudentFeedbackRepository feedbackRepository) {
        this.artistRepository = artistRepository;
        this.feedbackRepository = feedbackRepository;
    }

    @Override
    public void run(String... args) {
        if (artistRepository.count() == 0) {
            Artist artist = new Artist();
            artist.setName("Richard Sornaraj A");
            artist.setTagline("MUSICIAN | COMPOSER | PERFORMER");
            artist.setBiography(
                    "Richard Sornaraj A is a keyboardist, musician, composer, and performer with 15 years of keyboard playing experience. Alongside performing and composing, he conducts dedicated keyboard classes - offered both online and offline - and welcomes new learners with a free 20-minute demo session.");
            artist.setMusicalJourney(
                    "Started at 3rd standard music\nFinished 8 grades at keyboard from Trinity College London with Distinction");
            artist.setCreativePhilosophy(
                    "[Editable Creative Philosophy Placeholder] Describe how silence, touch, dynamics, and acoustic space transform single keys into emotional narrative.");
            artist.setMusicalInfluences(
                    "Christian Liturgical Music, Western Music, Contemporary Christian Music");
            artist.setExperienceSummary(
                    "Played 1000+ masses\nGuided College Choir\nMusic performance\nInstrumental performance\n15 years of keyboard playing experience conducting online & offline classes (Free 20-minute demo)");
            artist.setAchievements(
                    "Played 1000+ masses\nGuided College Choir\nOrganized festivals\nMusic performance\nInstrumental performance");
            artist.setProfileImage("/images/artist.jpeg");
            artist.setEmail("leemarose.victor@gmail.com");
            artist.setInstagramUrl("https://www.instagram.com/arichardsornarajkeys/");
            artist.setYoutubeUrl("https://www.youtube.com/@a.richard6344");
            artist.setSpotifyUrl("https://open.spotify.com/artist/placeholder");
            artist.setSoundcloudUrl("https://soundcloud.com/artist-placeholder");
            artistRepository.save(artist);
        }

        if (feedbackRepository.count() == 0) {
            StudentFeedback f1 = new StudentFeedback();
            f1.setStudentName("[Editable Student Name 1]");
            f1.setClassMode(ClassMode.ONLINE);
            f1.setRating(5);
            f1.setFeedbackText(
                    "[Editable Student Feedback Placeholder] Replace with real student feedback describing the clarity of the 20-minute demo and structured online keyboard lessons.");
            f1.setIsPlaceholder(true);

            StudentFeedback f2 = new StudentFeedback();
            f2.setStudentName("[Editable Student Name 2]");
            f2.setClassMode(ClassMode.OFFLINE);
            f2.setRating(5);
            f2.setFeedbackText(
                    "[Editable Student Feedback Placeholder] Replace with a verified testimonial highlighting hands-on technique, chord progressions, and rhythm guidance during offline classes.");
            f2.setIsPlaceholder(true);

            StudentFeedback f3 = new StudentFeedback();
            f3.setStudentName("[Editable Student Name 3]");
            f3.setClassMode(ClassMode.ONLINE);
            f3.setRating(5);
            f3.setFeedbackText(
                    "[Editable Student Feedback Placeholder] Replace with real feedback from students learning keyboard with Richard Sornaraj A.");
            f3.setIsPlaceholder(true);

            feedbackRepository.saveAll(List.of(f1, f2, f3));
        }
    }
}
