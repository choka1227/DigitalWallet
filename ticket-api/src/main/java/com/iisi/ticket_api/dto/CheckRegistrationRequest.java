package com.iisi.ticket_api.dto;

import java.time.LocalDate;

import com.fasterxml.jackson.annotation.JsonFormat;

public class CheckRegistrationRequest {
    private String idNumber;

    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate birthDate;

    // getters & setters
    public String getIdNumber() { return idNumber; }
    public void setIdNumber(String idNumber) { this.idNumber = idNumber; }

    public LocalDate getBirthDate() { return birthDate; }
    public void setBirthDate(LocalDate birthDate) { this.birthDate = birthDate; }
}