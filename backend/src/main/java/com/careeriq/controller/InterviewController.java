package com.careeriq.controller;

import com.careeriq.payload.ApiResponse;
import com.careeriq.payload.InterviewDto;
import com.careeriq.service.InterviewService;
import com.careeriq.repository.UserRepository;
import com.careeriq.entity.User;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import java.security.Principal;
import java.util.List;

@RestController
@RequestMapping("/api/interviews")
public class InterviewController {
    
    private final InterviewService interviewService;
    private final UserRepository userRepository;

    public InterviewController(InterviewService interviewService, UserRepository userRepository) {
        this.interviewService = interviewService;
        this.userRepository = userRepository;
    }

    @PostMapping("/schedule")
    @PreAuthorize("hasRole('RECRUITER')")
    public ResponseEntity<ApiResponse<InterviewDto>> scheduleInterview(@RequestBody InterviewDto dto) {
        InterviewDto scheduled = interviewService.scheduleInterview(dto);
        return ResponseEntity.ok(ApiResponse.success("Interview scheduled with Google Meet link", scheduled));
    }

    @GetMapping("/student")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<List<InterviewDto>>> getStudentInterviews(Principal principal) {
        User user = userRepository.findByEmail(principal.getName()).orElseThrow();
        return ResponseEntity.ok(ApiResponse.success("Interviews fetched", interviewService.getStudentInterviews(user.getId())));
    }
}
