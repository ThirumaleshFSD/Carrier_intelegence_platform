package com.careeriq.service;

import com.careeriq.entity.Student;
import com.careeriq.entity.User;
import com.careeriq.exception.ResourceNotFoundException;
import com.careeriq.payload.StudentProfileDto;
import com.careeriq.repository.StudentRepository;
import com.careeriq.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.UUID;

@Service
public class StudentServiceImpl implements StudentService {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;
    private final String UPLOAD_DIR = "uploads/resumes/";

    public StudentServiceImpl(UserRepository userRepository, StudentRepository studentRepository) {
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
        
        // Create upload directory if it doesn't exist
        File directory = new File(UPLOAD_DIR);
        if (!directory.exists()) {
            directory.mkdirs();
        }
    }

    @Override
    public StudentProfileDto getStudentProfile(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        Student student = studentRepository.findById(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found"));

        return mapToDto(student);
    }

    @Override
    public StudentProfileDto updateStudentProfile(String email, StudentProfileDto dto) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        user.setName(dto.getName());
        userRepository.save(user);
        
        Student student = studentRepository.findById(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found"));
                
        student.setCollege(dto.getCollege());
        student.setBranch(dto.getBranch());
        student.setCgpa(dto.getCgpa());
        student.setGraduationYear(dto.getGraduationYear());
        student.setGithub(dto.getGithub());
        student.setLinkedin(dto.getLinkedin());
        student.setPortfolio(dto.getPortfolio());
        
        Student updatedStudent = studentRepository.save(student);
        return mapToDto(updatedStudent);
    }

    @Override
    public String uploadResume(String email, MultipartFile file) {
        if (file.isEmpty()) {
            throw new RuntimeException("Please select a file to upload.");
        }
        
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
                
        Student student = studentRepository.findById(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found"));
                
        try {
            String fileName = UUID.randomUUID().toString() + "_" + file.getOriginalFilename();
            Path path = Paths.get(UPLOAD_DIR + fileName);
            Files.write(path, file.getBytes());
            
            // Save file URL/Path in DB
            String fileUrl = "/uploads/resumes/" + fileName;
            student.setResume(fileUrl);
            studentRepository.save(student);
            
            return fileUrl;
        } catch (IOException e) {
            throw new RuntimeException("Failed to store file", e);
        }
    }

    private StudentProfileDto mapToDto(Student student) {
        StudentProfileDto dto = new StudentProfileDto();
        dto.setName(student.getUser().getName());
        dto.setEmail(student.getUser().getEmail());
        dto.setCollege(student.getCollege());
        dto.setBranch(student.getBranch());
        dto.setCgpa(student.getCgpa());
        dto.setGraduationYear(student.getGraduationYear());
        dto.setGithub(student.getGithub());
        dto.setLinkedin(student.getLinkedin());
        dto.setPortfolio(student.getPortfolio());
        dto.setResume(student.getResume());
        return dto;
    }
}
