package com.examly.springapp.controller;

import com.examly.springapp.dto.InterviewRequest;
import com.examly.springapp.dto.InterviewResponse;
import com.examly.springapp.model.Interview;
import com.examly.springapp.service.InterviewService;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/interviews")
public class InterviewController {

    private final InterviewService service;

    public InterviewController(InterviewService service) {
        this.service = service;
    }

    @PostMapping
    public ResponseEntity<InterviewResponse> create(@Valid @RequestBody InterviewRequest req) {
        Interview created = service.createFromRequest(req);
        return ResponseEntity.ok(mapToResponse(created));
    }

    @GetMapping
    public ResponseEntity<Page<InterviewResponse>> list(Pageable pageable) {
        Page<InterviewResponse> page = service.listAll(pageable).map(this::mapToResponse);
        return ResponseEntity.ok(page);
    }

    @GetMapping("/{id}")
    public ResponseEntity<InterviewResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(mapToResponse(service.getById(id)));
    }

    @PutMapping("/{id}")
    public ResponseEntity<InterviewResponse> update(@PathVariable Long id,
                                                    @Valid @RequestBody InterviewRequest req) {
        Interview updated = service.update(id, req);
        return ResponseEntity.ok(mapToResponse(updated));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/status")
    public ResponseEntity<List<InterviewResponse>> byStatus(@RequestParam Interview.Status status) {
        List<InterviewResponse> list = service.findByStatus(status)
                .stream().map(this::mapToResponse).collect(Collectors.toList());
        return ResponseEntity.ok(list);
    }

    @GetMapping("/company")
    public ResponseEntity<Page<InterviewResponse>> byCompany(@RequestParam String q, Pageable pageable) {
        Page<InterviewResponse> page = service.findByCompany(q, pageable).map(this::mapToResponse);
        return ResponseEntity.ok(page);
    }

    @GetMapping("/candidate/{id}")
    public ResponseEntity<Page<InterviewResponse>> byCandidate(@PathVariable Long id, Pageable pageable) {
        Page<InterviewResponse> page = service.findByCandidateId(id, pageable).map(this::mapToResponse);
        return ResponseEntity.ok(page);
    }

    // NEW: get interviews by job application
    @GetMapping("/application/{applicationId}")
    public ResponseEntity<Page<InterviewResponse>> byApplication(@PathVariable Long applicationId,
                                                                 Pageable pageable) {
        Page<InterviewResponse> page = service.findByApplicationId(applicationId, pageable)
                .map(this::mapToResponse);
        return ResponseEntity.ok(page);
    }

    @GetMapping("/range")
    public ResponseEntity<List<InterviewResponse>> byDateRange(@RequestParam("start") String start,
                                                               @RequestParam("end") String end) {
        List<InterviewResponse> list = service
                .findBetweenDates(java.time.LocalDate.parse(start), java.time.LocalDate.parse(end))
                .stream().map(this::mapToResponse).collect(Collectors.toList());
        return ResponseEntity.ok(list);
    }

    private InterviewResponse mapToResponse(Interview i) {
        InterviewResponse r = new InterviewResponse();
        r.setInterviewId(i.getInterviewId());

        if (i.getCandidate() != null) {
            r.setCandidateId(i.getCandidate().getId());
            r.setCandidateName(i.getCandidate().getName());
        }

        // NEW: application
        if (i.getJobApplication() != null) {
            r.setApplicationId(i.getJobApplication().getApplicationId());
        }

        r.setCompanyName(i.getCompanyName());
        r.setJobTitle(i.getJobTitle());
        r.setInterviewDate(i.getInterviewDate());
        r.setInterviewType(i.getInterviewType());
        r.setStatus(i.getStatus());
        r.setFeedback(i.getFeedback());
        r.setCreatedAt(i.getCreatedAt());
        r.setUpdatedAt(i.getUpdatedAt());
        return r;
    }
}
