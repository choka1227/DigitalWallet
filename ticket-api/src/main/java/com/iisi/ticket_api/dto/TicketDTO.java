package com.iisi.ticket_api.dto;

public class TicketDTO {
    private String ticketId;
    private String ticketName;
    private int price;
    private String description;
    private int number;
    private boolean requiresVerification;
	public String getTicketId() {
		return ticketId;
	}
	public void setTicketId(String ticketId) {
		this.ticketId = ticketId;
	}
	public String getTicketName() {
		return ticketName;
	}
	public void setTicketName(String ticketName) {
		this.ticketName = ticketName;
	}
	public int getPrice() {
		return price;
	}
	public void setPrice(int price) {
		this.price = price;
	}
	public String getDescription() {
		return description;
	}
	public void setDescription(String description) {
		this.description = description;
	}
	public int getNumber() {
		return number;
	}
	public void setNumber(int number) {
		this.number = number;
	}
	public boolean isRequiresVerification() {
		return requiresVerification;
	}
	public void setRequiresVerification(boolean requiresVerification) {
		this.requiresVerification = requiresVerification;
	}

}