package com.cylinder.inventory.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Table;
import com.fasterxml.jackson.annotation.JsonFormat;
import java.time.LocalDate;

@Entity
@Table(name = "cylinders")
public class Cylinder {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String serialNumber;

    private Double pressure;
    private Double temperature;
    private String leakage;
    private String valveCondition;
    private String rustLevel;
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate mfgDate;
    @JsonFormat(pattern = "yyyy-MM-dd")
    private LocalDate lastTested;
    private String status;
    private Double predictionScore;

    public Cylinder() {
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getSerialNumber() {
        return serialNumber;
    }

    public void setSerialNumber(String serialNumber) {
        this.serialNumber = serialNumber;
    }

    public Double getPressure() {
        return pressure;
    }

    public void setPressure(Double pressure) {
        this.pressure = pressure;
    }

    public Double getTemperature() {
        return temperature;
    }

    public void setTemperature(Double temperature) {
        this.temperature = temperature;
    }

    public String getLeakage() {
        return leakage;
    }

    public void setLeakage(String leakage) {
        this.leakage = leakage;
    }

    public String getValveCondition() {
        return valveCondition;
    }

    public void setValveCondition(String valveCondition) {
        this.valveCondition = valveCondition;
    }

    public String getRustLevel() {
        return rustLevel;
    }

    public void setRustLevel(String rustLevel) {
        this.rustLevel = rustLevel;
    }

    public LocalDate getMfgDate() {
        return mfgDate;
    }

    public void setMfgDate(LocalDate mfgDate) {
        this.mfgDate = mfgDate;
    }

    public LocalDate getLastTested() {
        return lastTested;
    }

    public void setLastTested(LocalDate lastTested) {
        this.lastTested = lastTested;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public Double getPredictionScore() {
        return predictionScore;
    }

    public void setPredictionScore(Double predictionScore) {
        this.predictionScore = predictionScore;
    }
}
