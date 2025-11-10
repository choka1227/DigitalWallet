package com.iisi.ticket_api.dto;

import java.util.List;

public class RegionDTO {
	private String regionId;
    private String regionName;
    private List<MuseumDTO> museums;
    
	public String getRegionId() {
		return regionId;
	}
	public void setRegionId(String regionId) {
		this.regionId = regionId;
	}
	public String getRegionName() {
		return regionName;
	}
	public void setRegionName(String regionName) {
		this.regionName = regionName;
	}
	public List<MuseumDTO> getMuseums() {
		return museums;
	}
	public void setMuseums(List<MuseumDTO> museums) {
		this.museums = museums;
	}
    
}
