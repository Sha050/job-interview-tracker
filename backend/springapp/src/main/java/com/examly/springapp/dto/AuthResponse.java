package com.examly.springapp.dto;

public class AuthResponse {

    private Long userId;
    private String username;
    private String role;
    private Long candidateId; // null for interviewer

    public AuthResponse(Long userId, String username, String role, Long candidateId) {
        this.userId = userId;
        this.username = username;
        this.role = role;
        this.candidateId = candidateId;
    }

    public Long getUserId() { return userId; }
    public String getUsername() { return username; }
    public String getRole() { return role; }
    public Long getCandidateId() { return candidateId; }
}
