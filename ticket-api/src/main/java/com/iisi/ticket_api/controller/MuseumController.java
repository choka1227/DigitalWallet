package com.iisi.ticket_api.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import com.iisi.ticket_api.dto.RegionDTO;
import com.iisi.ticket_api.service.MuseumService;

@RestController
public class MuseumController {

    private final MuseumService museumService;

    public MuseumController(MuseumService museumService) {
        this.museumService = museumService;
    }

    @GetMapping("/api/museums")
    public List<RegionDTO> getAllMuseums() {
        return museumService.getAllRegionsWithMuseumsAndTickets();
    }
}