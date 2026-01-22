package com.cylinder.inventory.controller;

import com.cylinder.inventory.model.Cylinder;
import com.cylinder.inventory.service.CylinderService;
import com.cylinder.inventory.service.MLPredictionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/cylinders")
@CrossOrigin(origins = "*")
public class CylinderController {

    private final CylinderService cylinderService;
    private final MLPredictionService mlPredictionService;

    @GetMapping("/test")
    public ResponseEntity<String> test() {
        return ResponseEntity.ok("Backend is running!");
    }

    public CylinderController(CylinderService cylinderService, MLPredictionService mlPredictionService) {
        this.cylinderService = cylinderService;
        this.mlPredictionService = mlPredictionService;
    }

    @GetMapping
    public ResponseEntity<?> getAllCylinders() {
        try {
            return ResponseEntity.ok(cylinderService.getAllCylinders());
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error: " + e.getMessage());
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<Cylinder> getCylinderById(@PathVariable Long id) {
        return cylinderService.getCylinderById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<Cylinder> createCylinder(@RequestBody Cylinder cylinder) {
        return ResponseEntity.ok(cylinderService.saveCylinder(cylinder));
    }

    @PostMapping("/batch")
    public ResponseEntity<List<Cylinder>> createCylinders(@RequestBody List<Cylinder> cylinders) {
        return ResponseEntity.ok(cylinderService.saveAllCylinders(cylinders));
    }

    @PutMapping("/{id}")
    public ResponseEntity<Cylinder> updateCylinder(@PathVariable Long id, @RequestBody Cylinder cylinder) {
        try {
            return ResponseEntity.ok(cylinderService.updateCylinder(id, cylinder));
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCylinder(@PathVariable Long id) {
        cylinderService.deleteCylinder(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/status/{status}")
    public ResponseEntity<List<Cylinder>> getCylindersByStatus(@PathVariable String status) {
        return ResponseEntity.ok(cylinderService.getCylindersByStatus(status));
    }

    @PostMapping("/{id}/predict")
    public ResponseEntity<PredictionResponse> predictDefect(@PathVariable Long id) {
        try {
            Cylinder cylinder = cylinderService.updatePredictionScore(id);
            double score = cylinder.getPredictionScore();

            PredictionResponse response = new PredictionResponse(
                    cylinder.getId(),
                    score,
                    mlPredictionService.getRiskLevel(score),
                    mlPredictionService.getRecommendation(score));

            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    // Inner class for prediction response
    public record PredictionResponse(
            Long cylinderId,
            double predictionScore,
            String riskLevel,
            String recommendation) {
    }
}
