package com.careeriq.service;

import com.careeriq.payload.StudentProfileDto;
import org.springframework.web.multipart.MultipartFile;

public interface StudentService {
    StudentProfileDto getStudentProfile(String email);
    StudentProfileDto updateStudentProfile(String email, StudentProfileDto studentProfileDto);
    String uploadResume(String email, MultipartFile file);
}
