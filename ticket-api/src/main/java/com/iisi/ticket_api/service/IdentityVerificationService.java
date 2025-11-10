package com.iisi.ticket_api.service;

import java.time.LocalDate;

import com.iisi.ticket_api.entity.IdentityVerification;

public interface IdentityVerificationService {
    IdentityVerification checkRegistration(String idNumber, LocalDate birthDate);

    IdentityVerification registerMuseumCard(String idNumber, LocalDate birthDate, String transactionId);
}
