package com.careeriq.service;

import com.careeriq.entity.Student;
import com.careeriq.entity.User;
import com.careeriq.exception.ResourceNotFoundException;
import com.careeriq.repository.StudentRepository;
import com.careeriq.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;

@Service
public class ReadinessService {

    private final UserRepository userRepository;
    private final StudentRepository studentRepository;

    public ReadinessService(UserRepository userRepository, StudentRepository studentRepository) {
        this.userRepository = userRepository;
        this.studentRepository = studentRepository;
    }

    public Map<String, Object> calculateReadinessScore(String email) {
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        Student student = studentRepository.findById(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Student profile not found"));

        int resumeScore = student.getResume() != null ? 20 : 0;
        int cgpaScore = (student.getCgpa() != null && student.getCgpa() >= 7.0) ? 20 : (student.getCgpa() != null ? 10 : 0);
        int linksScore = (student.getGithub() != null && student.getLinkedin() != null) ? 20 : 0;
        int profileScore = (student.getCollege() != null && student.getBranch() != null) ? 20 : 0;
        
        int finalScore = resumeScore + cgpaScore + linksScore + profileScore + 10; // 10 base points

        Map<String, Object> result = new HashMap<>();
        result.put("finalScore", finalScore + "%");
        result.put("resume", resumeScore + "/20");
        result.put("cgpa", cgpaScore + "/20");
        result.put("links", linksScore + "/20");
        result.put("profile", profileScore + "/20");
        
        return result;
    }
}
