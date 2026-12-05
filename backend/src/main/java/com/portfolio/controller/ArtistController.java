package com.portfolio.controller;

import com.portfolio.dto.ArtistDto;
import com.portfolio.dto.ArtistUpdateRequest;
import com.portfolio.security.RequireAdmin;
import com.portfolio.service.ArtistService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/artist")
public class ArtistController {

    private final ArtistService artistService;

    public ArtistController(ArtistService artistService) {
        this.artistService = artistService;
    }

    @GetMapping
    public ResponseEntity<ArtistDto> getArtist() {
        return ResponseEntity.ok(artistService.getPrimaryArtist());
    }

    @PutMapping
    @RequireAdmin
    public ResponseEntity<ArtistDto> updateArtist(@Valid @RequestBody ArtistUpdateRequest request) {
        return ResponseEntity.ok(artistService.updatePrimaryArtist(request));
    }
}
