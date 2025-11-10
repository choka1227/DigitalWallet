package com.iisi.ticket_api.entity;

import java.util.List;

import jakarta.persistence.CascadeType;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

@Entity
@Table(name = "region")
public class Region {

	@Id
    @Column(name = "region_id", length = 20)
    private String regionId;

    @Column(name = "region_name", nullable = false, length = 50)
    private String regionName;

    @OneToMany(mappedBy = "region", cascade = CascadeType.ALL)
    private List<Museum> museums;

    // getters & setters
    public String getRegionId() { return regionId; }
    public void setRegionId(String regionId) { this.regionId = regionId; }
    public String getRegionName() { return regionName; }
    public void setRegionName(String regionName) { this.regionName = regionName; }
    public List<Museum> getMuseums() { return museums; }
    public void setMuseums(List<Museum> museums) { this.museums = museums; }
}
