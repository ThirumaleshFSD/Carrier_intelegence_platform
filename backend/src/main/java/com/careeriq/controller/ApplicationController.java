package com.careeriq.controller;

import com.careeriq.payload.ApiResponse;
import com.careeriq.payload.ApplicationDto;
import com.careeriq.service.ApplicationService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping("/{jobId}/apply")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<ApplicationDto>> applyForJob(@PathVariable Long jobId, Principal principal) {
        ApplicationDto app = applicationService.applyForJob(principal.getName(), jobId);
        return new ResponseEntity<>(ApiResponse.success("Successfully applied for the job", app), HttpStatus.CREATED);
    }

    @GetMapping("/me")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<List<ApplicationDto>>> getMyApplications(Principal principal) {
        return ResponseEntity.ok(ApiResponse.success("Applications fetched successfully", applicationService.getMyApplications(principal.getName())));
    }

    @GetMapping("/job/{jobId}")
    @PreAuthorize("hasRole('RECRUITER')")
    public ResponseEntity<ApiResponse<List<ApplicationDto>>> getJobApplications(@PathVariable Long jobId, Principal principal) {
        return ResponseEntity.ok(ApiResponse.success("Job applications fetched successfully", applicationService.getApplicationsForJob(jobId, principal.getName())));
    }
}
