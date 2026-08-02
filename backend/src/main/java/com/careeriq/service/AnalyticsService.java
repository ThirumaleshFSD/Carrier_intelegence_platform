package com.careeriq.service;

import com.careeriq.repository.ApplicationRepository;
import com.careeriq.repository.StudentRepository;
import com.careeriq.repository.JobRepository;
import org.springframework.stereotype.Service;
import java.util.HashMap;
import java.util.Map;

@Service
public class AnalyticsService {
    private final ApplicationRepository applicationRepository;
    private final StudentRepository studentRepository;
    private final JobRepository jobRepository;

    public AnalyticsService(ApplicationRepository applicationRepository, StudentRepository studentRepository, JobRepository jobRepository) {
        this.applicationRepository = applicationRepository;
        this.studentRepository = studentRepository;
        this.jobRepository = jobRepository;
    }

    public Map<String, Object> getStudentAnalytics(Long studentId) {
        Map<String, Object> stats = new HashMap<>();
        long totalApplied = applicationRepository.findByStudentStudentId(studentId).size();
        stats.put("totalApplications", totalApplied);
        // We can add "selected", "rejected" stats later once Application status logic is expanded
        return stats;
    }

    public Map<String, Object> getAdminAnalytics() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("totalStudents", studentRepository.count());
        stats.put("totalJobs", jobRepository.count());
        stats.put("totalApplications", applicationRepository.count());
        return stats;
    }
}
