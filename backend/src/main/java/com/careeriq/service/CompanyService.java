package com.careeriq.service;

import com.careeriq.payload.CompanyDto;
import java.util.List;

public interface CompanyService {
    CompanyDto createOrUpdateCompany(String recruiterEmail, CompanyDto companyDto);
    CompanyDto getCompanyProfile(String recruiterEmail);
    List<CompanyDto> getAllCompanies();
}
