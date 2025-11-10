package com.iisi.ticket_api.entity;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "identity_verification")
public class IdentityVerification {

    @EmbeddedId
    private IdentityVerificationId id;

    @Column(name = "transaction_id", nullable = false, length = 50, unique = true)
    private String transactionId;

    // getters & setters
    public IdentityVerificationId getId() { return id; }
    public void setId(IdentityVerificationId id) { this.id = id; }

    public String getTransactionId() { return transactionId; }
    public void setTransactionId(String transactionId) { this.transactionId = transactionId; }
}