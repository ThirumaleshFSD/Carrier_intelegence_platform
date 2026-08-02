package com.careeriq.repository;

import com.careeriq.entity.Interview;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface InterviewRepository extends JpaRepository<Interview, Long> {
    List<Interview> findByStudentStudentId(Long studentId);
    List<Interview> findByJobId(Long jobId);
}
