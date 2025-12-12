package com.examly.springapp.service;

import com.examly.springapp.model.Candidate;
import com.examly.springapp.repository.CandidateRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CandidateService {
    private final CandidateRepository repo;

    public CandidateService(CandidateRepository repo) {
        this.repo = repo;
    }

    public Candidate create(Candidate c) { return repo.save(c); }

    public List<Candidate> listAll() { return repo.findAll(); }

    public Candidate getById(Long id) {
        return repo.findById(id).orElseThrow(() -> new RuntimeException("Candidate not found: " + id));
    }

    public Candidate update(Long id, Candidate update) {
        Candidate existing = getById(id);
        existing.setName(update.getName());
        existing.setEmail(update.getEmail());
        existing.setPhone(update.getPhone());
        existing.setSkills(update.getSkills());
        existing.setExperienceInMonths(update.getExperienceInMonths());
        existing.setResumeUrl(update.getResumeUrl());
        return repo.save(existing);
    }

    public void delete(Long id) { repo.deleteById(id); }

    public List<Candidate> searchByName(String q) { return repo.findByNameContainingIgnoreCase(q); }
}
