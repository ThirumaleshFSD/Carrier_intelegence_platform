package com.careeriq.controller;

import com.careeriq.payload.ApiResponse;
import com.careeriq.payload.StudentProfileDto;
import com.careeriq.service.StudentService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.security.Principal;

@RestController
@RequestMapping("/api/student")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping("/profile")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<StudentProfileDto>> getProfile(Principal principal) {
        StudentProfileDto profile = studentService.getStudentProfile(principal.getName());
        return ResponseEntity.ok(ApiResponse.success("Profile fetched successfully", profile));
    }

    @PutMapping("/profile")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<StudentProfileDto>> updateProfile(
            @RequestBody StudentProfileDto dto, Principal principal) {
        StudentProfileDto updatedProfile = studentService.updateStudentProfile(principal.getName(), dto);
        return ResponseEntity.ok(ApiResponse.success("Profile updated successfully", updatedProfile));
    }

    @PostMapping("/resume")
    @PreAuthorize("hasRole('STUDENT')")
    public ResponseEntity<ApiResponse<String>> uploadResume(
            @RequestParam("file") MultipartFile file, Principal principal) {
        String fileUrl = studentService.uploadResume(principal.getName(), file);
        return ResponseEntity.ok(ApiResponse.success("Resume uploaded successfully", fileUrl));
    }
}
