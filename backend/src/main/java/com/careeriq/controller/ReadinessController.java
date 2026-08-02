package com.careeriq.controller;

import com.careeriq.payload.ApiResponse;
import com.careeriq.service.ReadinessService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.security.Principal;
import java.util.Map;

@RestController
@RequestMapping("/api/readiness")
public class ReadinessController {

    private final ReadinessService readinessService;

    public ReadinessController(ReadinessService readinessService) {
        this.readinessService = readinessService;
    }

    @GetMapping("/score")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<Map<String, Object>>> getScore(Principal principal) {
        Map<String, Object> score = readinessService.calculateReadinessScore(principal.getName());
        return ResponseEntity.ok(ApiResponse.success("Readiness score calculated", score));
    }
}
