package com.careeriq.service;

import com.careeriq.entity.Company;
import com.careeriq.entity.User;
import com.careeriq.exception.ResourceNotFoundException;
import com.careeriq.payload.CompanyDto;
import com.careeriq.repository.CompanyRepository;
import com.careeriq.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class CompanyServiceImpl implements CompanyService {

    private final CompanyRepository companyRepository;
    private final UserRepository userRepository;

    public CompanyServiceImpl(CompanyRepository companyRepository, UserRepository userRepository) {
        this.companyRepository = companyRepository;
        this.userRepository = userRepository;
    }

    @Override
    public CompanyDto createOrUpdateCompany(String recruiterEmail, CompanyDto dto) {
        User recruiter = userRepository.findByEmail(recruiterEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Recruiter not found"));

        Company company = companyRepository.findByRecruiterId(recruiter.getId())
                .orElse(new Company());

        company.setName(dto.getName());
        company.setLocation(dto.getLocation());
        company.setWebsite(dto.getWebsite());
        company.setPackageOffered(dto.getPackageOffered());
        company.setRecruiter(recruiter);

        Company savedCompany = companyRepository.save(company);
        return mapToDto(savedCompany);
    }

    @Override
    public CompanyDto getCompanyProfile(String recruiterEmail) {
        User recruiter = userRepository.findByEmail(recruiterEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Recruiter not found"));

        Company company = companyRepository.findByRecruiterId(recruiter.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Company profile not found"));

        return mapToDto(company);
    }

    @Override
    public List<CompanyDto> getAllCompanies() {
        return companyRepository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    private CompanyDto mapToDto(Company company) {
        CompanyDto dto = new CompanyDto();
        dto.setId(company.getId());
        dto.setName(company.getName());
        dto.setLocation(company.getLocation());
        dto.setWebsite(company.getWebsite());
        dto.setPackageOffered(company.getPackageOffered());
        return dto;
    }
}
