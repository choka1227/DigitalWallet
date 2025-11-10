package com.iisi.ticket_api.entity;

import java.io.Serializable;
import java.time.LocalDate;
import java.util.Objects;

import jakarta.persistence.Embeddable;

@Embeddable
public class IdentityVerificationId implements Serializable {
    private String idNumber;

    private LocalDate birthDate;

    public IdentityVerificationId() {}

    public IdentityVerificationId(String idNumber, LocalDate birthDate) {
        this.idNumber = idNumber;
        this.birthDate = birthDate;
    }

    @Override
    public boolean equals(Object o) {
        if (this == o) return true;
        if (!(o instanceof IdentityVerificationId)) return false;
        IdentityVerificationId that = (IdentityVerificationId) o;
        return Objects.equals(idNumber, that.idNumber) &&
               Objects.equals(birthDate, that.birthDate);
    }

    @Override
    public int hashCode() {
        return Objects.hash(idNumber, birthDate);
    }

    // getters & setters
    public String getIdNumber() { return idNumber; }
    public void setIdNumber(String idNumber) { this.idNumber = idNumber; }

    public LocalDate getBirthDate() { return birthDate; }
    public void setBirthDate(LocalDate birthDate) { this.birthDate = birthDate; }
}