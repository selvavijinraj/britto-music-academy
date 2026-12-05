package com.portfolio.service;

import com.portfolio.dto.ArtistDto;
import com.portfolio.dto.ArtistUpdateRequest;
import com.portfolio.entity.Artist;
import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.repository.ArtistRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ArtistService {

    private final ArtistRepository artistRepository;

    public ArtistService(ArtistRepository artistRepository) {
        this.artistRepository = artistRepository;
    }

    @Transactional(readOnly = true)
    public ArtistDto getPrimaryArtist() {
        Artist artist = artistRepository.findAll().stream()
                .findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Artist profile has not been initialized yet."));
        return toDto(artist);
    }

    @Transactional
    public ArtistDto updatePrimaryArtist(ArtistUpdateRequest request) {
        Artist artist = artistRepository.findAll().stream()
                .findFirst()
                .orElseGet(Artist::new);

        artist.setName(request.getName().trim());
        artist.setTagline(request.getTagline().trim());
        artist.setBiography(request.getBiography().trim());
        artist.setMusicalJourney(trimOrNull(request.getMusicalJourney()));
        artist.setCreativePhilosophy(trimOrNull(request.getCreativePhilosophy()));
        artist.setMusicalInfluences(trimOrNull(request.getMusicalInfluences()));
        artist.setExperienceSummary(trimOrNull(request.getExperienceSummary()));
        artist.setAchievements(trimOrNull(request.getAchievements()));
        artist.setProfileImage(trimOrNull(request.getProfileImage()));
        artist.setEmail(request.getEmail().trim());
        artist.setInstagramUrl(trimOrNull(request.getInstagramUrl()));
        artist.setYoutubeUrl(trimOrNull(request.getYoutubeUrl()));
        artist.setSpotifyUrl(trimOrNull(request.getSpotifyUrl()));
        artist.setSoundcloudUrl(trimOrNull(request.getSoundcloudUrl()));

        return toDto(artistRepository.save(artist));
    }

    private String trimOrNull(String value) {
        if (value == null) {
            return null;
        }
        String trimmed = value.trim();
        return trimmed.isEmpty() ? null : trimmed;
    }

    private ArtistDto toDto(Artist entity) {
        ArtistDto dto = new ArtistDto();
        dto.setId(entity.getId());
        dto.setName(entity.getName());
        dto.setTagline(entity.getTagline());
        dto.setBiography(entity.getBiography());
        dto.setMusicalJourney(entity.getMusicalJourney());
        dto.setCreativePhilosophy(entity.getCreativePhilosophy());
        dto.setMusicalInfluences(entity.getMusicalInfluences());
        dto.setExperienceSummary(entity.getExperienceSummary());
        dto.setAchievements(entity.getAchievements());
        dto.setProfileImage(entity.getProfileImage());
        dto.setEmail(entity.getEmail());
        dto.setInstagramUrl(entity.getInstagramUrl());
        dto.setYoutubeUrl(entity.getYoutubeUrl());
        dto.setSpotifyUrl(entity.getSpotifyUrl());
        dto.setSoundcloudUrl(entity.getSoundcloudUrl());
        dto.setCreatedAt(entity.getCreatedAt());
        dto.setUpdatedAt(entity.getUpdatedAt());
        return dto;
    }
}
