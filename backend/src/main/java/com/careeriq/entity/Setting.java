package com.careeriq.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "settings")
public class Setting {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String theme = "dark";
    private String language = "en";
    private boolean emailNotifications = true;
    private boolean pushNotifications = true;

    @OneToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    public Setting() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTheme() { return theme; }
    public void setTheme(String theme) { this.theme = theme; }
    public String getLanguage() { return language; }
    public void setLanguage(String language) { this.language = language; }
    public boolean isEmailNotifications() { return emailNotifications; }
    public void setEmailNotifications(boolean emailNotifications) { this.emailNotifications = emailNotifications; }
    public boolean isPushNotifications() { return pushNotifications; }
    public void setPushNotifications(boolean pushNotifications) { this.pushNotifications = pushNotifications; }
    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }
}
