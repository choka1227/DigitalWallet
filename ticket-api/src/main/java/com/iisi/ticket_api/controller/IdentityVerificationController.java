package com.iisi.ticket_api.controller;

import java.util.HashMap;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.util.StringUtils;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.iisi.ticket_api.dto.CheckRegistrationRequest;
import com.iisi.ticket_api.dto.RegisterMuseumCardRequest;
import com.iisi.ticket_api.entity.IdentityVerification;
import com.iisi.ticket_api.service.IdentityVerificationService;

@RestController
@RequestMapping("/api")
public class IdentityVerificationController {

    private final IdentityVerificationService service;

    public IdentityVerificationController(IdentityVerificationService service) {
        this.service = service;
    }

    @PostMapping("/check-registration")
    public Map<String, Object> checkRegistration(@RequestBody CheckRegistrationRequest request) {
        IdentityVerification record = service.checkRegistration(
                request.getIdNumber(),
                request.getBirthDate()
        );

        Map<String, Object> response = new HashMap<>();
        response.put("registered", record != null);
        if (record != null) {
            response.put("transactionId", record.getTransactionId());
        }
        return response;
    }

    @PostMapping("/register-museum-card")
    public Map<String, Object> registerMuseumCard(@RequestBody RegisterMuseumCardRequest request) {
        IdentityVerification record = service.registerMuseumCard(
                request.getIdNumber(),
                request.getBirthDate(),
                request.getTransactionId()
        );

        Map<String, Object> response = new HashMap<>();
        response.put("success", true);
        response.put("transactionId", record.getTransactionId());
        return response;
    }
}
