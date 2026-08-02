package com.careeriq.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "learning_tasks")
public class LearningTask {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;
    private String skill; // e.g., "Docker", "AWS"
    private boolean isCompleted = false;
    private String type; // e.g., "VIDEO", "COURSE", "MINI_PROJECT", "QUIZ"

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    public LearningTask() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getSkill() { return skill; }
    public void setSkill(String skill) { this.skill = skill; }
    public boolean isCompleted() { return isCompleted; }
    public void setCompleted(boolean completed) { isCompleted = completed; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public Student getStudent() { return student; }
    public void setStudent(Student student) { this.student = student; }
}
