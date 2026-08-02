package com.careeriq.controller;

import com.careeriq.payload.ApiResponse;
import com.careeriq.payload.JobDto;
import com.careeriq.service.JobService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/jobs")
public class JobController {

    private final JobService jobService;

    public JobController(JobService jobService) {
        this.jobService = jobService;
    }

    @PostMapping
    @PreAuthorize("hasRole('RECRUITER')")
    public ResponseEntity<ApiResponse<JobDto>> createJob(@RequestBody JobDto dto, Principal principal) {
        JobDto savedJob = jobService.createJob(principal.getName(), dto);
        return new ResponseEntity<>(ApiResponse.success("Job posted successfully", savedJob), HttpStatus.CREATED);
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<JobDto>>> getAllJobs() {
        return ResponseEntity.ok(ApiResponse.success("Jobs fetched successfully", jobService.getAllJobs()));
    }

    @GetMapping("/company/{companyId}")
    public ResponseEntity<ApiResponse<List<JobDto>>> getJobsByCompany(@PathVariable Long companyId) {
        return ResponseEntity.ok(ApiResponse.success("Company jobs fetched successfully", jobService.getJobsByCompany(companyId)));
    }
}
