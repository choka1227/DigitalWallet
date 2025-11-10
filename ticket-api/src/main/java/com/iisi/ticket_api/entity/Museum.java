package com.iisi.ticket_api.entity;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table(name = "museum")
public class Museum {

    @Id
    @Column(name = "museum_id", length = 50)
    private String museumId;

    @Column(name = "museum_name", nullable = false, length = 100)
    private String museumName;

    @ManyToOne
    @JoinColumn(name = "region_id", nullable = false)
    private Region region;

    @OneToMany(mappedBy = "museum", cascade = CascadeType.ALL)
    private List<Ticket> tickets;

    // getters & setters
    public String getMuseumId() { return museumId; }
    public void setMuseumId(String museumId) { this.museumId = museumId; }
    public String getMuseumName() { return museumName; }
    public void setMuseumName(String museumName) { this.museumName = museumName; }
    public Region getRegion() { return region; }
    public void setRegion(Region region) { this.region = region; }
    public List<Ticket> getTickets() { return tickets; }
    public void setTickets(List<Ticket> tickets) { this.tickets = tickets; }
}
