package com.examly.springapp.controller;

import java.util.List;
import java.util.Map;

import javax.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.dto.JobApplicationRequest;
import com.examly.springapp.model.JobApplication;
import com.examly.springapp.service.JobApplicationService;

@RestController
@RequestMapping("/api/applications")
public class JobApplicationController {

    @Autowired
    private JobApplicationService service;

    @PostMapping("")
    public JobApplication create(@Valid @RequestBody JobApplicationRequest req) {
        return service.createJobApplication(req);
    }

    @GetMapping("")
    public List<JobApplication> getAll() {
        return service.getAllApplications();
    }

    @GetMapping("/{id}")
    public JobApplication getById(@PathVariable Long id) {
        return service.findById(id);
    }

    @PutMapping("/{id}")
    public JobApplication update(@PathVariable Long id, @Valid @RequestBody JobApplicationRequest req) {
        return service.updateJobApplication(id, req);
    }

    @PatchMapping("/{id}/status")
    public JobApplication patchStatus(@PathVariable Long id, @RequestBody Map<String, Object> updates) {
        return service.patchStatus(id, updates);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.deleteJobApplication(id);
    }

    @GetMapping("/candidate/{candidateId}")
    public List<JobApplication> byCandidate(@PathVariable Long candidateId) {
        return service.getByCandidate(candidateId);
    }

    @GetMapping("/company/{companyId}")
    public List<JobApplication> byCompany(@PathVariable Long companyId) {
        return service.getByCompany(companyId);
    }

    @GetMapping("/status")
    public List<JobApplication> byStatus(@RequestParam JobApplication.Status status) {
        return service.getByStatus(status);
    }
}
