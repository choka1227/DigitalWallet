package com.iisi.ticket_api.service.impl;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;

import com.iisi.ticket_api.dto.MuseumDTO;
import com.iisi.ticket_api.dto.RegionDTO;
import com.iisi.ticket_api.dto.TicketDTO;
import com.iisi.ticket_api.entity.Museum;
import com.iisi.ticket_api.entity.Region;
import com.iisi.ticket_api.entity.Ticket;
import com.iisi.ticket_api.repository.MuseumRepository;
import com.iisi.ticket_api.repository.RegionRepository;
import com.iisi.ticket_api.repository.TicketRepository;
import com.iisi.ticket_api.service.MuseumService;

@Service
public class MuseumServiceImpl implements MuseumService {

    private final RegionRepository regionRepository;
    private final MuseumRepository museumRepository;
    private final TicketRepository ticketRepository;

    public MuseumServiceImpl(RegionRepository regionRepository, MuseumRepository museumRepository, TicketRepository ticketRepository) {
        this.regionRepository = regionRepository;
        this.museumRepository = museumRepository;
        this.ticketRepository = ticketRepository;
    }

    @Override
    public List<RegionDTO> getAllRegionsWithMuseumsAndTickets() {
        List<RegionDTO> regionDTOList = new ArrayList<>();
        List<Region> regions = regionRepository.findAll();

        for (Region region : regions) {
            RegionDTO regionDTO = new RegionDTO();
            regionDTO.setRegionId(region.getRegionId());
            regionDTO.setRegionName(region.getRegionName());

            List<MuseumDTO> museumDTOList = new ArrayList<>();
            List<Museum> museums = museumRepository.findByRegion_RegionId(region.getRegionId());

            for (Museum museum : museums) {
                MuseumDTO museumDTO = new MuseumDTO();
                museumDTO.setMuseumId(museum.getMuseumId());
                museumDTO.setMuseumName(museum.getMuseumName());

                List<TicketDTO> ticketDTOList = new ArrayList<>();
                List<Ticket> tickets = ticketRepository.findByMuseum_MuseumId(museum.getMuseumId());
                for (Ticket ticket : tickets) {
                    TicketDTO ticketDTO = new TicketDTO();
                    ticketDTO.setTicketId(ticket.getTicketId());
                    ticketDTO.setTicketName(ticket.getTicketName());
                    ticketDTO.setPrice(ticket.getPrice());
                    ticketDTO.setDescription(ticket.getDescription());
                    ticketDTO.setNumber(ticket.getNumber());
                    ticketDTO.setRequiresVerification(ticket.isRequiresVerification());
                    ticketDTOList.add(ticketDTO);
                }

                museumDTO.setTickets(ticketDTOList);
                museumDTOList.add(museumDTO);
            }

            regionDTO.setMuseums(museumDTOList);
            regionDTOList.add(regionDTO);
        }

        return regionDTOList;
    }
}