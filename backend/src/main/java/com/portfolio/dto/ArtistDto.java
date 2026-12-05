package com.portfolio.dto;

import java.time.LocalDateTime;

public class ArtistDto {
    private Long id;
    private String name;
    private String tagline;
    private String biography;
    private String musicalJourney;
    private String creativePhilosophy;
    private String musicalInfluences;
    private String experienceSummary;
    private String achievements;
    private String profileImage;
    private String email;
    private String instagramUrl;
    private String youtubeUrl;
    private String spotifyUrl;
    private String soundcloudUrl;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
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
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}
