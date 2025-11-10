package com.iisi.ticket_api.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "ticket")
public class Ticket {

    @Id
    @Column(name = "ticket_id", length = 50)
    private String ticketId;

    @Column(name = "ticket_name", nullable = false, length = 100)
    private String ticketName;

    @Column(nullable = false)
    private int price;

    @Column(length = 255)
    private String description;

    @Column(nullable = false)
    private int number = 0;

    @Column(name = "requires_verification", nullable = false)
    private boolean requiresVerification = false;

    @ManyToOne
    @JoinColumn(name = "museum_id", nullable = false)
    private Museum museum;

    // getters & setters
    public String getTicketId() { return ticketId; }
    public void setTicketId(String ticketId) { this.ticketId = ticketId; }
    public String getTicketName() { return ticketName; }
    public void setTicketName(String ticketName) { this.ticketName = ticketName; }
    public int getPrice() { return price; }
    public void setPrice(int price) { this.price = price; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public int getNumber() { return number; }
    public void setNumber(int number) { this.number = number; }
    public boolean isRequiresVerification() { return requiresVerification; }
    public void setRequiresVerification(boolean requiresVerification) { this.requiresVerification = requiresVerification; }
    public Museum getMuseum() { return museum; }
    public void setMuseum(Museum museum) { this.museum = museum; }
}
