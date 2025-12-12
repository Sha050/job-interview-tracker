package com.examly.springapp.service;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.dto.JobApplicationRequest;
import com.examly.springapp.model.Candidate;
import com.examly.springapp.model.Company;
import com.examly.springapp.model.JobApplication;
import com.examly.springapp.repository.JobApplicationRepository;

@Service
public class JobApplicationService {

    @Autowired
    private JobApplicationRepository repo;

    @Autowired
    private CandidateService candidateService;

    @Autowired
    private CompanyService companyService;

    public JobApplication createJobApplication(JobApplicationRequest req) {
        Candidate candidate = candidateService.getById(req.getCandidateId());
        Company company = companyService.findCompanyById(req.getCompanyId());

        JobApplication app = new JobApplication();
        app.setCandidate(candidate);
        app.setCompany(company);
        app.setJobTitle(req.getJobTitle());
        app.setJobLocation(req.getJobLocation());
        app.setApplicationSource(req.getApplicationSource());
        app.setAppliedDate(req.getAppliedDate() != null ? req.getAppliedDate() : LocalDate.now());
        if (req.getStatus() != null) {
            app.setStatus(req.getStatus());
        }
        app.setNotes(req.getNotes());

        return repo.save(app);
    }

    public List<JobApplication> getAllApplications() {
        return repo.findAll();
    }

    public JobApplication findById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("JobApplication with id " + id + " not found."));
    }

    public JobApplication updateJobApplication(Long id, JobApplicationRequest req) {
        JobApplication existing = findById(id);

        if (req.getCandidateId() != null) {
            Candidate candidate = candidateService.getById(req.getCandidateId());
            existing.setCandidate(candidate);
        }

        if (req.getCompanyId() != null) {
            Company company = companyService.findCompanyById(req.getCompanyId());
            existing.setCompany(company);
        }

        existing.setJobTitle(req.getJobTitle());
        existing.setJobLocation(req.getJobLocation());
        existing.setApplicationSource(req.getApplicationSource());
        if (req.getAppliedDate() != null) {
            existing.setAppliedDate(req.getAppliedDate());
        }
        if (req.getStatus() != null) {
            existing.setStatus(req.getStatus());
        }
        existing.setNotes(req.getNotes());

        return repo.save(existing);
    }

    public JobApplication updateStatus(Long id, JobApplication.Status newStatus, String notes) {
        JobApplication existing = findById(id);
        existing.setStatus(newStatus);
        if (notes != null) {
            existing.setNotes(notes);
        }
        return repo.save(existing);
    }

    public void deleteJobApplication(Long id) {
        repo.deleteById(id);
    }

    public List<JobApplication> getByCandidate(Long candidateId) {
        return repo.findByCandidate_Id(candidateId);
    }

    public List<JobApplication> getByCompany(Long companyId) {
        return repo.findByCompany_CompanyId(companyId);
    }

    public List<JobApplication> getByStatus(JobApplication.Status status) {
        return repo.findByStatus(status);
    }

    public JobApplication patchStatus(Long id, Map<String, Object> updates) {
        JobApplication existing = findById(id);

        if (updates.containsKey("status")) {
            String statusStr = updates.get("status").toString();
            existing.setStatus(JobApplication.Status.valueOf(statusStr));
        }

        if (updates.containsKey("notes")) {
            Object n = updates.get("notes");
            existing.setNotes(n == null ? null : n.toString());
        }

        return repo.save(existing);
    }
}
