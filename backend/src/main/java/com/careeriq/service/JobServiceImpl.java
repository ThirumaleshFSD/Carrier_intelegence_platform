package com.careeriq.service;

import com.careeriq.entity.Company;
import com.careeriq.entity.Job;
import com.careeriq.entity.User;
import com.careeriq.exception.ResourceNotFoundException;
import com.careeriq.payload.JobDto;
import com.careeriq.repository.CompanyRepository;
import com.careeriq.repository.JobRepository;
import com.careeriq.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class JobServiceImpl implements JobService {

    private final JobRepository jobRepository;
    private final CompanyRepository companyRepository;
    private final UserRepository userRepository;

    public JobServiceImpl(JobRepository jobRepository, CompanyRepository companyRepository, UserRepository userRepository) {
        this.jobRepository = jobRepository;
        this.companyRepository = companyRepository;
        this.userRepository = userRepository;
    }

    @Override
    public JobDto createJob(String recruiterEmail, JobDto dto) {
        User recruiter = userRepository.findByEmail(recruiterEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Recruiter not found"));

        Company company = companyRepository.findByRecruiterId(recruiter.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Company profile not found. Create it first."));

        Job job = new Job();
        job.setTitle(dto.getTitle());
        job.setDescription(dto.getDescription());
        job.setMinCgpa(dto.getMinCgpa());
        job.setCompany(company);

        Job savedJob = jobRepository.save(job);
        return mapToDto(savedJob);
    }

    @Override
    public List<JobDto> getJobsByCompany(Long companyId) {
        return jobRepository.findByCompanyId(companyId).stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    public List<JobDto> getAllJobs() {
        return jobRepository.findAll().stream().map(this::mapToDto).collect(Collectors.toList());
    }

    private JobDto mapToDto(Job job) {
        JobDto dto = new JobDto();
        dto.setId(job.getId());
        dto.setTitle(job.getTitle());
        dto.setDescription(job.getDescription());
        dto.setMinCgpa(job.getMinCgpa());
        dto.setCompanyId(job.getCompany().getId());
        dto.setCompanyName(job.getCompany().getName());
        return dto;
    }
}
