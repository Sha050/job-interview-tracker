package com.examly.springapp.controller;

import com.examly.springapp.model.Candidate;
import com.examly.springapp.service.CandidateService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.validation.Valid;
import java.util.List;

@RestController
@RequestMapping("/api/candidates")
public class CandidateController {
    private final CandidateService service;

    public CandidateController(CandidateService service) { this.service = service; }

    @PostMapping
    public ResponseEntity<Candidate> create(@Valid @RequestBody Candidate c) {
        return ResponseEntity.ok(service.create(c));
    }

    @GetMapping
    public ResponseEntity<List<Candidate>> listAll() { return ResponseEntity.ok(service.listAll()); }

    @GetMapping("/{id}")
    public ResponseEntity<Candidate> getById(@PathVariable Long id) { return ResponseEntity.ok(service.getById(id)); }

    @PutMapping("/{id}")
    public ResponseEntity<Candidate> update(@PathVariable Long id, @Valid @RequestBody Candidate c) {
        return ResponseEntity.ok(service.update(id, c));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/search")
    public ResponseEntity<List<Candidate>> search(@RequestParam("q") String q) {
        return ResponseEntity.ok(service.searchByName(q));
    }
}
