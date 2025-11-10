package com.iisi.ticket_api.service;

import java.util.List;

import com.iisi.ticket_api.dto.RegionDTO;

public interface MuseumService {
    List<RegionDTO> getAllRegionsWithMuseumsAndTickets();
}
