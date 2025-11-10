package com.iisi.ticket_api.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.iisi.ticket_api.entity.Ticket;

public interface TicketRepository extends JpaRepository<Ticket, String> {
    List<Ticket> findByMuseum_MuseumId(String museumId);
}
