package com.careeriq.controller;

import com.careeriq.payload.ApiResponse;
import com.careeriq.payload.CompanyDto;
import com.careeriq.service.CompanyService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/companies")
public class CompanyController {

    private final CompanyService companyService;

    public CompanyController(CompanyService companyService) {
        this.companyService = companyService;
    }

    @PostMapping("/profile")
    @PreAuthorize("hasRole('RECRUITER')")
    public ResponseEntity<ApiResponse<CompanyDto>> createOrUpdateProfile(@RequestBody CompanyDto dto, Principal principal) {
        CompanyDto savedCompany = companyService.createOrUpdateCompany(principal.getName(), dto);
        return ResponseEntity.ok(ApiResponse.success("Company profile saved successfully", savedCompany));
    }

    @GetMapping("/profile")
    @PreAuthorize("hasRole('RECRUITER')")
    public ResponseEntity<ApiResponse<CompanyDto>> getMyCompanyProfile(Principal principal) {
        CompanyDto company = companyService.getCompanyProfile(principal.getName());
        return ResponseEntity.ok(ApiResponse.success("Company profile fetched successfully", company));
    }

    @GetMapping
    public ResponseEntity<ApiResponse<List<CompanyDto>>> getAllCompanies() {
        return ResponseEntity.ok(ApiResponse.success("Companies fetched successfully", companyService.getAllCompanies()));
    }
}
