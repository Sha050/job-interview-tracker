package com.examly.springapp.service;

import com.examly.springapp.dto.InterviewRequest;
import com.examly.springapp.model.Candidate;
import com.examly.springapp.model.Interview;
import com.examly.springapp.model.JobApplication;
import com.examly.springapp.repository.InterviewRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;

@Service
public class InterviewService {

    private final InterviewRepository repo;
    private final CandidateService candidateService;
    private final JobApplicationService jobApplicationService;

    public InterviewService(InterviewRepository repo,
                            CandidateService candidateService,
                            JobApplicationService jobApplicationService) {
        this.repo = repo;
        this.candidateService = candidateService;
        this.jobApplicationService = jobApplicationService;
    }

    public Interview createFromRequest(InterviewRequest req) {
        Candidate c = candidateService.getById(req.getCandidateId());
        Interview i = new Interview();
        i.setCandidate(c);
        i.setCompanyName(req.getCompanyName());
        i.setJobTitle(req.getJobTitle());
        i.setInterviewDate(req.getInterviewDate());
        i.setInterviewType(req.getInterviewType());
        if (req.getStatus() != null) {
            i.setStatus(req.getStatus());
        }
        i.setFeedback(req.getFeedback());

        // NEW: attach job application if provided
        if (req.getApplicationId() != null) {
            JobApplication app = jobApplicationService.findById(req.getApplicationId());
            i.setJobApplication(app);
        }

        return repo.save(i);
    }

    public Interview getById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Interview not found: " + id));
    }

    public Page<Interview> listAll(Pageable pageable) {
        return repo.findAll(pageable);
    }

    public Interview update(Long id, InterviewRequest req) {
        Interview existing = getById(id);

        if (req.getCandidateId() != null) {
            Candidate c = candidateService.getById(req.getCandidateId());
            existing.setCandidate(c);
        }

        existing.setCompanyName(req.getCompanyName());
        existing.setJobTitle(req.getJobTitle());
        existing.setInterviewDate(req.getInterviewDate());
        existing.setInterviewType(req.getInterviewType());
        if (req.getStatus() != null) {
            existing.setStatus(req.getStatus());
        }
        existing.setFeedback(req.getFeedback());

        // NEW: update job application link if provided
        if (req.getApplicationId() != null) {
            JobApplication app = jobApplicationService.findById(req.getApplicationId());
            existing.setJobApplication(app);
        }

        return repo.save(existing);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }

    public List<Interview> findByStatus(Interview.Status status) {
        return repo.findByStatus(status);
    }

    public Page<Interview> findByCompany(String company, Pageable pageable) {
        return repo.findByCompanyNameContainingIgnoreCase(company, pageable);
    }

    public Page<Interview> findByCandidateId(Long cid, Pageable pageable) {
        return repo.findByCandidate_Id(cid, pageable);
    }

    // NEW
    public Page<Interview> findByApplicationId(Long appId, Pageable pageable) {
        return repo.findByJobApplication_ApplicationId(appId, pageable);
    }

    public List<Interview> findBetweenDates(LocalDate start, LocalDate end) {
        return repo.findByInterviewDateBetween(start, end);
    }

    // if you already have patch() etc, keep them as-is
    public Interview patch(Long id, Map<String, Object> updates) {
        Interview existing = getById(id);

        if (updates.containsKey("status") && updates.get("status") != null) {
            String statusStr = updates.get("status").toString();
            existing.setStatus(Interview.Status.valueOf(statusStr));
        }
        if (updates.containsKey("feedback")) {
            Object fb = updates.get("feedback");
            existing.setFeedback(fb == null ? null : fb.toString());
        }
        return repo.save(existing);
    }
}
