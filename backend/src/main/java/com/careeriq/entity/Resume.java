package com.careeriq.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "resumes")
public class Resume {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String fileUrl;
    private String version;
    private Integer atsScore;
    private String resumeTips;

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    public Resume() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getFileUrl() { return fileUrl; }
    public void setFileUrl(String fileUrl) { this.fileUrl = fileUrl; }
    public String getVersion() { return version; }
    public void setVersion(String version) { this.version = version; }
    public Integer getAtsScore() { return atsScore; }
    public void setAtsScore(Integer atsScore) { this.atsScore = atsScore; }
    public String getResumeTips() { return resumeTips; }
    public void setResumeTips(String resumeTips) { this.resumeTips = resumeTips; }
    public Student getStudent() { return student; }
    public void setStudent(Student student) { this.student = student; }
}
