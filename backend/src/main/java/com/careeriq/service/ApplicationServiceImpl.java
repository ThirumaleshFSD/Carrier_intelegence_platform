package com.careeriq.service;

import com.careeriq.entity.Application;
import com.careeriq.entity.Company;
import com.careeriq.entity.Job;
import com.careeriq.entity.Student;
import com.careeriq.entity.User;
import com.careeriq.exception.ResourceNotFoundException;
import com.careeriq.payload.ApplicationDto;
import com.careeriq.repository.ApplicationRepository;
import com.careeriq.repository.CompanyRepository;
import com.careeriq.repository.JobRepository;
import com.careeriq.repository.StudentRepository;
import com.careeriq.repository.UserRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ApplicationServiceImpl implements ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final JobRepository jobRepository;
    private final StudentRepository studentRepository;
    private final UserRepository userRepository;
    private final CompanyRepository companyRepository;

    public ApplicationServiceImpl(ApplicationRepository applicationRepository,
                                  JobRepository jobRepository,
                                  StudentRepository studentRepository,
                                  UserRepository userRepository,
                                  CompanyRepository companyRepository) {
        this.applicationRepository = applicationRepository;
        this.jobRepository = jobRepository;
        this.studentRepository = studentRepository;
        this.userRepository = userRepository;
        this.companyRepository = companyRepository;
    }

    @Override
    public ApplicationDto applyForJob(String studentEmail, Long jobId) {
        User user = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
                
        Student student = studentRepository.findById(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found"));
                
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found"));

        // Add readiness or CGPA checks here later (Phase 9)

        Application application = new Application();
        application.setStudent(student);
        application.setJob(job);
        application.setStatus("APPLIED");

        Application savedApp = applicationRepository.save(application);
        return mapToDto(savedApp);
    }

    @Override
    public List<ApplicationDto> getMyApplications(String studentEmail) {
        User user = userRepository.findByEmail(studentEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
                
        return applicationRepository.findByStudentStudentId(user.getId())
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    @Override
    public List<ApplicationDto> getApplicationsForJob(Long jobId, String recruiterEmail) {
        // verify recruiter owns the company that posted the job
        User recruiter = userRepository.findByEmail(recruiterEmail)
                .orElseThrow(() -> new ResourceNotFoundException("Recruiter not found"));
                
        Company company = companyRepository.findByRecruiterId(recruiter.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Company profile not found"));
                
        Job job = jobRepository.findById(jobId)
                .orElseThrow(() -> new ResourceNotFoundException("Job not found"));
                
        if (!job.getCompany().getId().equals(company.getId())) {
            throw new RuntimeException("Unauthorized: You do not own this job posting");
        }

        return applicationRepository.findByJobId(jobId)
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    private ApplicationDto mapToDto(Application app) {
        ApplicationDto dto = new ApplicationDto();
        dto.setId(app.getId());
        dto.setStudentId(app.getStudent().getStudentId());
        dto.setStudentName(app.getStudent().getUser().getName());
        dto.setJobId(app.getJob().getId());
        dto.setJobTitle(app.getJob().getTitle());
        dto.setCompanyName(app.getJob().getCompany().getName());
        dto.setStatus(app.getStatus());
        return dto;
    }
}
