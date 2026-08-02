package com.careeriq.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "students")
public class Student {
    @Id
    private Long studentId; // Matches userId

    @OneToOne
    @MapsId
    @JoinColumn(name = "student_id")
    private User user;

    private String college;
    private String branch;
    private Double cgpa;
    private Integer graduationYear;
    private String resume; // URL to the resume file
    private String github;
    private String linkedin;
    private String portfolio;
    private String phone;
    private String address;
    private String languages;

    public Student() {}

    public Student(Long studentId, User user, String college, String branch, Double cgpa, Integer graduationYear, String resume, String github, String linkedin, String portfolio, String phone, String address, String languages) {
        this.studentId = studentId;
        this.user = user;
        this.college = college;
        this.branch = branch;
        this.cgpa = cgpa;
        this.graduationYear = graduationYear;
        this.resume = resume;
        this.github = github;
        this.linkedin = linkedin;
        this.portfolio = portfolio;
        this.phone = phone;
        this.address = address;
        this.languages = languages;
    }

    public Long getStudentId() {
        return studentId;
    }

    public void setStudentId(Long studentId) {
        this.studentId = studentId;
    }

    public User getUser() {
        return user;
    }

    public void setUser(User user) {
        this.user = user;
    }

    public String getCollege() {
        return college;
    }

    public void setCollege(String college) {
        this.college = college;
    }

    public String getBranch() {
        return branch;
    }

    public void setBranch(String branch) {
        this.branch = branch;
    }

    public Double getCgpa() {
        return cgpa;
    }

    public void setCgpa(Double cgpa) {
        this.cgpa = cgpa;
    }

    public Integer getGraduationYear() {
        return graduationYear;
    }

    public void setGraduationYear(Integer graduationYear) {
        this.graduationYear = graduationYear;
    }

    public String getResume() {
        return resume;
    }

    public void setResume(String resume) {
        this.resume = resume;
    }

    public String getGithub() {
        return github;
    }

    public void setGithub(String github) {
        this.github = github;
    }

    public String getLinkedin() {
        return linkedin;
    }

    public void setLinkedin(String linkedin) {
        this.linkedin = linkedin;
    }

    public String getPortfolio() {
        return portfolio;
    }

    public void setPortfolio(String portfolio) {
        this.portfolio = portfolio;
    }

    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }

    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }

    public String getLanguages() { return languages; }
    public void setLanguages(String languages) { this.languages = languages; }
}
