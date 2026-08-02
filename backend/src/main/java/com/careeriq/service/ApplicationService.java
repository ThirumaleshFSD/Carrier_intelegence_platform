package com.careeriq.service;

import com.careeriq.payload.ApplicationDto;
import java.util.List;

public interface ApplicationService {
    ApplicationDto applyForJob(String studentEmail, Long jobId);
    List<ApplicationDto> getMyApplications(String studentEmail);
    List<ApplicationDto> getApplicationsForJob(Long jobId, String recruiterEmail);
}
