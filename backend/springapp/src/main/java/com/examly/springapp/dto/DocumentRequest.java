package com.examly.springapp.dto;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;

public class DocumentRequest {

    @NotNull
    private Long candidateId;

    @NotBlank
    private String name;

    @NotBlank
    private String type;

    @NotBlank
    private String fileUrl;

    private String notes;

    public Long getCandidateId() {
        return candidateId;
    }
    public void setCandidateId(Long candidateId) {
        this.candidateId = candidateId;
    }

    public String getName() {
        return name;
    }
    public void setName(String name) {
        this.name = name;
    }

    public String getType() {
        return type;
    }
    public void setType(String type) {
        this.type = type;
    }

    public String getFileUrl() {
        return fileUrl;
    }
    public void setFileUrl(String fileUrl) {
        this.fileUrl = fileUrl;
    }

    public String getNotes() {
        return notes;
    }
    public void setNotes(String notes) {
        this.notes = notes;
    }
}
