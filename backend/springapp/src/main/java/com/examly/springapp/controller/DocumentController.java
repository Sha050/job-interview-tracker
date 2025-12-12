package com.examly.springapp.controller;

import java.util.List;

import javax.validation.Valid;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import com.examly.springapp.dto.DocumentRequest;
import com.examly.springapp.model.Document;
import com.examly.springapp.service.DocumentService;

@RestController
@RequestMapping("/api/documents")
public class DocumentController {

    @Autowired
    private DocumentService service;

    @PostMapping("")
    public Document create(@Valid @RequestBody DocumentRequest req) {
        return service.create(req);
    }

    @GetMapping("")
    public List<Document> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public Document getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @GetMapping("/candidate/{candidateId}")
    public List<Document> getByCandidate(@PathVariable Long candidateId) {
        return service.getByCandidate(candidateId);
    }

    @PutMapping("/{id}")
    public Document update(@PathVariable Long id, @Valid @RequestBody DocumentRequest req) {
        return service.update(id, req);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
