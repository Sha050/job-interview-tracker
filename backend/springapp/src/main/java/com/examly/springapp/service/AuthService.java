package com.examly.springapp.service;

import com.examly.springapp.dto.AuthResponse;
import com.examly.springapp.dto.LoginRequest;
import com.examly.springapp.dto.SignupRequest;
import com.examly.springapp.model.Candidate;
import com.examly.springapp.model.UserAccount;
import com.examly.springapp.model.UserRole;
import com.examly.springapp.repository.CandidateRepository;
import com.examly.springapp.repository.UserAccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    @Autowired
    private UserAccountRepository userRepo;

    @Autowired
    private CandidateRepository candidateRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public AuthResponse signup(SignupRequest request) {
        if (userRepo.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already taken");
        }
        if (userRepo.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        UserRole role = UserRole.valueOf(request.getRole().toUpperCase());

        Candidate candidate = null;
        if (role == UserRole.CANDIDATE) {
            candidate = new Candidate();
            candidate.setName(request.getName());
            candidate.setEmail(request.getEmail());
            candidate.setPhone(request.getPhone());
            candidate.setSkills(request.getSkills());
            candidate = candidateRepo.save(candidate);
        }

        UserAccount user = new UserAccount();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
        user.setRole(role);
        user.setCandidate(candidate);

        user = userRepo.save(user);

        Long candidateId = candidate != null ? candidate.getId() : null;
        return new AuthResponse(user.getId(), user.getUsername(), user.getRole().name(), candidateId);
    }

    public AuthResponse login(LoginRequest request) {
        UserAccount user = userRepo.findByUsername(request.getUsername())
                .orElseThrow(() -> new RuntimeException("Invalid username or password"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPasswordHash())) {
            throw new RuntimeException("Invalid username or password");
        }

        Long candidateId = user.getCandidate() != null ? user.getCandidate().getId() : null;
        return new AuthResponse(user.getId(), user.getUsername(), user.getRole().name(), candidateId);
    }
}
