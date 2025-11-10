package com.iisi.ticket_api.repository;

import java.time.LocalDate;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.iisi.ticket_api.entity.IdentityVerification;
import com.iisi.ticket_api.entity.IdentityVerificationId;

@Repository
public interface IdentityVerificationRepository extends JpaRepository<IdentityVerification, IdentityVerificationId> {

    @Query("SELECT i FROM IdentityVerification i WHERE i.id.idNumber = :idNumber AND i.id.birthDate = :birthDate")
    Optional<IdentityVerification> findByIdNumberAndBirthDate(@Param("idNumber") String idNumber,
                                                              @Param("birthDate") LocalDate birthDate);
}