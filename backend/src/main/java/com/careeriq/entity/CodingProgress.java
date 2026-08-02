package com.careeriq.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "coding_progress")
public class CodingProgress {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String platform; // "LeetCode", "HackerRank", etc.
    private Integer problemsSolved = 0;
    private Integer contestRating = 0;
    private Integer currentStreak = 0;
    private Integer weeklyGoal = 0;

    @ManyToOne
    @JoinColumn(name = "student_id", nullable = false)
    private Student student;

    public CodingProgress() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getPlatform() { return platform; }
    public void setPlatform(String platform) { this.platform = platform; }
    public Integer getProblemsSolved() { return problemsSolved; }
    public void setProblemsSolved(Integer problemsSolved) { this.problemsSolved = problemsSolved; }
    public Integer getContestRating() { return contestRating; }
    public void setContestRating(Integer contestRating) { this.contestRating = contestRating; }
    public Integer getCurrentStreak() { return currentStreak; }
    public void setCurrentStreak(Integer currentStreak) { this.currentStreak = currentStreak; }
    public Integer getWeeklyGoal() { return weeklyGoal; }
    public void setWeeklyGoal(Integer weeklyGoal) { this.weeklyGoal = weeklyGoal; }
    public Student getStudent() { return student; }
    public void setStudent(Student student) { this.student = student; }
}
