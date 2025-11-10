package com.iisi.ticket_api.service.impl;

import java.time.LocalDate;
import java.util.Optional;
import java.util.UUID;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.iisi.ticket_api.entity.IdentityVerification;
import com.iisi.ticket_api.entity.IdentityVerificationId;
import com.iisi.ticket_api.repository.IdentityVerificationRepository;
import com.iisi.ticket_api.service.IdentityVerificationService;

@Service
public class IdentityVerificationServiceImpl implements IdentityVerificationService {

    private final IdentityVerificationRepository repository;

    public IdentityVerificationServiceImpl(IdentityVerificationRepository repository) {
        this.repository = repository;
    }

    @Override
    public IdentityVerification checkRegistration(String idNumber, LocalDate birthDate) {
        return repository.findByIdNumberAndBirthDate(idNumber, birthDate).orElse(null);
    }

    @Override
    public IdentityVerification registerMuseumCard(String idNumber, LocalDate birthDate, String transactionId) {
        IdentityVerificationId pk = new IdentityVerificationId(idNumber, birthDate);
        Optional<IdentityVerification> existing = repository.findById(pk);

        if (existing.isPresent()) {
            // 已存在，更新 transactionId
            IdentityVerification record = existing.get();
            record.setTransactionId(transactionId);
            return repository.save(record);
        }

        IdentityVerification newRecord = new IdentityVerification();
        newRecord.setId(pk);
        newRecord.setTransactionId(transactionId);
        return repository.save(newRecord);
    }
}
