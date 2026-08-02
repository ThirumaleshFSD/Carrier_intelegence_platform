package com.careeriq.service;

import com.careeriq.payload.JobDto;
import java.util.List;

public interface JobService {
    JobDto createJob(String recruiterEmail, JobDto jobDto);
    List<JobDto> getJobsByCompany(Long companyId);
    List<JobDto> getAllJobs();
}
