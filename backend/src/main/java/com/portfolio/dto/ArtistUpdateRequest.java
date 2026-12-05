package com.portfolio.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class ArtistUpdateRequest {

    @NotBlank(message = "Artist name is required")
    @Size(max = 120, message = "Artist name must not exceed 120 characters")
    private String name;

    @NotBlank(message = "Tagline is required")
    @Size(max = 200, message = "Tagline must not exceed 200 characters")
    private String tagline;

    @NotBlank(message = "Biography is required")
    private String biography;

    private String musicalJourney;
    private String creativePhilosophy;

    @Size(max = 500, message = "Musical influences must not exceed 500 characters")
    private String musicalInfluences;

    private String experienceSummary;
    private String achievements;

    @Size(max = 500, message = "Profile image URL must not exceed 500 characters")
    private String profileImage;

    @NotBlank(message = "Contact email is required")
    @Email(message = "Please provide a valid email address")
    @Size(max = 180, message = "Email must not exceed 180 characters")
    private String email;

    @Size(max = 500)
    private String instagramUrl;
    @Size(max = 500)
    private String youtubeUrl;
    @Size(max = 500)
    private String spotifyUrl;
    @Size(max = 500)
    private String soundcloudUrl;

    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getTagline() { return tagline; }
    public void setTagline(String tagline) { this.tagline = tagline; }
    public String getBiography() { return biography; }
    public void setBiography(String biography) { this.biography = biography; }
    public String getMusicalJourney() { return musicalJourney; }
    public void setMusicalJourney(String musicalJourney) { this.musicalJourney = musicalJourney; }
    public String getCreativePhilosophy() { return creativePhilosophy; }
    public void setCreativePhilosophy(String creativePhilosophy) { this.creativePhilosophy = creativePhilosophy; }
    public String getMusicalInfluences() { return musicalInfluences; }
    public void setMusicalInfluences(String musicalInfluences) { this.musicalInfluences = musicalInfluences; }
    public String getExperienceSummary() { return experienceSummary; }
    public void setExperienceSummary(String experienceSummary) { this.experienceSummary = experienceSummary; }
    public String getAchievements() { return achievements; }
    public void setAchievements(String achievements) { this.achievements = achievements; }
    public String getProfileImage() { return profileImage; }
    public void setProfileImage(String profileImage) { this.profileImage = profileImage; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getInstagramUrl() { return instagramUrl; }
    public void setInstagramUrl(String instagramUrl) { this.instagramUrl = instagramUrl; }
    public String getYoutubeUrl() { return youtubeUrl; }
    public void setYoutubeUrl(String youtubeUrl) { this.youtubeUrl = youtubeUrl; }
    public String getSpotifyUrl() { return spotifyUrl; }
    public void setSpotifyUrl(String spotifyUrl) { this.spotifyUrl = spotifyUrl; }
    public String getSoundcloudUrl() { return soundcloudUrl; }
    public void setSoundcloudUrl(String soundcloudUrl) { this.soundcloudUrl = soundcloudUrl; }
}
