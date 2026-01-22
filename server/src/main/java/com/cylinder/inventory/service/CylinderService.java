package com.cylinder.inventory.service;

import com.cylinder.inventory.model.Cylinder;
import com.cylinder.inventory.repository.CylinderRepository;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CylinderService {

    private final CylinderRepository cylinderRepository;
    private final MLPredictionService mlPredictionService;

    public CylinderService(CylinderRepository cylinderRepository, MLPredictionService mlPredictionService) {
        this.cylinderRepository = cylinderRepository;
        this.mlPredictionService = mlPredictionService;
    }

    public List<Cylinder> getAllCylinders() {
        return cylinderRepository.findAll();
    }

    public Optional<Cylinder> getCylinderById(@NonNull Long id) {
        return cylinderRepository.findById(id);
    }

    public Cylinder saveCylinder(@NonNull Cylinder cylinder) {
        return cylinderRepository.save(cylinder);
    }

    public List<Cylinder> saveAllCylinders(@NonNull List<Cylinder> cylinders) {
        return cylinderRepository.saveAll(cylinders);
    }

    public Cylinder updateCylinder(@NonNull Long id, @NonNull Cylinder updatedCylinder) {
        return cylinderRepository.findById(id)
                .map(existing -> {
                    updatedCylinder.setId(id);
                    return cylinderRepository.save(updatedCylinder);
                })
                .orElseThrow(() -> new RuntimeException("Cylinder not found with id: " + id));
    }

    public void deleteCylinder(@NonNull Long id) {
        cylinderRepository.deleteById(id);
    }

    public List<Cylinder> getCylindersByStatus(@NonNull String status) {
        return cylinderRepository.findByStatus(status);
    }

    public Cylinder updatePredictionScore(@NonNull Long id) {
        return cylinderRepository.findById(id)
                .map(cylinder -> {
                    double score = mlPredictionService.calculateDefectScore(cylinder);
                    cylinder.setPredictionScore(score);
                    return cylinderRepository.save(cylinder);
                })
                .orElseThrow(() -> new RuntimeException("Cylinder not found with id: " + id));
    }
}
