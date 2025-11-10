package com.iisi.ticket_api.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.iisi.ticket_api.entity.Museum;

public interface MuseumRepository extends JpaRepository<Museum, String> {
    List<Museum> findByRegion_RegionId(String regionId);
}