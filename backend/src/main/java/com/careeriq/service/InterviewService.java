package com.careeriq.service;

import com.careeriq.entity.Interview;
import com.careeriq.entity.Job;
import com.careeriq.entity.Student;
import com.careeriq.exception.ResourceNotFoundException;
import com.careeriq.payload.InterviewDto;
import com.careeriq.repository.InterviewRepository;
import com.careeriq.repository.JobRepository;
import com.careeriq.repository.StudentRepository;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class InterviewService {

    private final InterviewRepository interviewRepository;
    private final JobRepository jobRepository;
    private final StudentRepository studentRepository;

    public InterviewService(InterviewRepository interviewRepository, JobRepository jobRepository, StudentRepository studentRepository) {
        this.interviewRepository = interviewRepository;
        this.jobRepository = jobRepository;
        this.studentRepository = studentRepository;
    }

    public InterviewDto scheduleInterview(InterviewDto dto) {
        Job job = jobRepository.findById(dto.getJobId())
                .orElseThrow(() -> new ResourceNotFoundException("Job not found"));
        Student student = studentRepository.findById(dto.getStudentId())
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        Interview interview = new Interview();
        interview.setJob(job);
        interview.setStudent(student);
        interview.setDate(dto.getDate());
        interview.setMode(dto.getMode());
        interview.setStatus("SCHEDULED");
        
        // Mock Google Meet link creation
        String mockLink = "https://meet.google.com/" + java.util.UUID.randomUUID().toString().substring(0, 11).replace("-", "");
        interview.setMeetingLink(mockLink);

        Interview saved = interviewRepository.save(interview);
        return mapToDto(saved);
    }

    public List<InterviewDto> getStudentInterviews(Long studentId) {
        return interviewRepository.findByStudentStudentId(studentId)
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    public List<InterviewDto> getJobInterviews(Long jobId) {
        return interviewRepository.findByJobId(jobId)
                .stream().map(this::mapToDto).collect(Collectors.toList());
    }

    private InterviewDto mapToDto(Interview i) {
        InterviewDto dto = new InterviewDto();
        dto.setId(i.getId());
        dto.setStudentId(i.getStudent().getStudentId());
        dto.setJobId(i.getJob().getId());
        dto.setJobTitle(i.getJob().getTitle());
        dto.setCompanyName(i.getJob().getCompany().getName());
        dto.setDate(i.getDate());
        dto.setMode(i.getMode());
        dto.setStatus(i.getStatus());
        dto.setMeetingLink(i.getMeetingLink());
        return dto;
    }
}
