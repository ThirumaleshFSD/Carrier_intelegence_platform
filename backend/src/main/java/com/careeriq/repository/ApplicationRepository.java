package com.careeriq.repository;

import com.careeriq.entity.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByStudentStudentId(Long studentId);
    List<Application> findByJobId(Long jobId);
}
