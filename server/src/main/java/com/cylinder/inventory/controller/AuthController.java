package com.cylinder.inventory.controller;

import com.cylinder.inventory.model.User;
import com.cylinder.inventory.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "*")
public class AuthController {

    private final UserRepository userRepository;

    public AuthController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) {

        if (userRepository.findByUsername(user.getUsername()).isPresent()) {
            Map<String, String> error = new HashMap<>();
            error.put("message", "Username already exists");
            return ResponseEntity.badRequest().body(error);
        }

        User savedUser = userRepository.save(user);

        Map<String, Object> response = new HashMap<>();
        response.put("message", "User registered successfully");
        response.put("username", savedUser.getUsername());

        return ResponseEntity.ok(response);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginRequest) {

        return userRepository.findByUsername(loginRequest.getUsername())
                .map(foundUser -> {
                    if (foundUser.getPassword().equals(loginRequest.getPassword())) {
                        Map<String, Object> response = new HashMap<>();
                        response.put("message", "Login successful");
                        response.put("username", foundUser.getUsername());
                        return ResponseEntity.ok(response);
                    } else {
                        Map<String, String> error = new HashMap<>();
                        error.put("message", "Invalid credentials");
                        return ResponseEntity.badRequest().body(error);
                    }
                })
                .orElseGet(() -> {
                    Map<String, String> error = new HashMap<>();
                    error.put("message", "User not found");
                    return ResponseEntity.badRequest().body(error);
                });
    }
}
