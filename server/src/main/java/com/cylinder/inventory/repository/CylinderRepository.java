package com.cylinder.inventory.repository;

import com.cylinder.inventory.model.Cylinder;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CylinderRepository extends JpaRepository<Cylinder, Long> {
    List<Cylinder> findByStatus(String status);
}
