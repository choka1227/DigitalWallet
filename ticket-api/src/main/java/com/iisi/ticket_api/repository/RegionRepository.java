package com.iisi.ticket_api.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.iisi.ticket_api.entity.Region;

public interface RegionRepository extends JpaRepository<Region, String> {
	
}

