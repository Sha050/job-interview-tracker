package com.examly.springapp.service;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.dto.DocumentRequest;
import com.examly.springapp.model.Candidate;
import com.examly.springapp.model.Document;
import com.examly.springapp.repository.DocumentRepository;

@Service
public class DocumentService {

    @Autowired
    private DocumentRepository repo;

    @Autowired
    private CandidateService candidateService;

    public Document create(DocumentRequest req) {
        Candidate candidate = candidateService.getById(req.getCandidateId());

        Document doc = new Document();
        doc.setCandidate(candidate);
        doc.setName(req.getName());
        doc.setType(req.getType());
        doc.setFileUrl(req.getFileUrl());
        doc.setNotes(req.getNotes());
        doc.setUploadedAt(LocalDateTime.now());

        return repo.save(doc);
    }

    public List<Document> getAll() {
        return repo.findAll();
    }

    public Document getById(Long id) {
        return repo.findById(id)
                .orElseThrow(() -> new RuntimeException("Document with id " + id + " not found."));
    }

    public List<Document> getByCandidate(Long candidateId) {
        return repo.findByCandidate_Id(candidateId);
    }

    public Document update(Long id, DocumentRequest req) {
        Document existing = getById(id);
        Candidate candidate = candidateService.getById(req.getCandidateId());

        existing.setCandidate(candidate);
        existing.setName(req.getName());
        existing.setType(req.getType());
        existing.setFileUrl(req.getFileUrl());
        existing.setNotes(req.getNotes());
        // keep uploadedAt as original
        return repo.save(existing);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }

    public long countAll() {
        return repo.count();
    }
}
