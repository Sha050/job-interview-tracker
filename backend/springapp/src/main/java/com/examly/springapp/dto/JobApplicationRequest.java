package com.examly.springapp.dto;

import java.time.LocalDate;

import javax.validation.constraints.NotNull;

import com.examly.springapp.model.JobApplication;

public class JobApplicationRequest {

    @NotNull
    private Long candidateId;

    @NotNull
    private Long companyId;

    private String jobTitle;
    private String jobLocation;
    private String applicationSource;
    private LocalDate appliedDate;
    private JobApplication.Status status;
    private String notes;

    public Long getCandidateId() {
        return candidateId;
    }
    public void setCandidateId(Long candidateId) {
        this.candidateId = candidateId;
    }

    public Long getCompanyId() {
        return companyId;
    }
    public void setCompanyId(Long companyId) {
        this.companyId = companyId;
    }

    public String getJobTitle() {
        return jobTitle;
    }
    public void setJobTitle(String jobTitle) {
        this.jobTitle = jobTitle;
    }

    public String getJobLocation() {
        return jobLocation;
    }
    public void setJobLocation(String jobLocation) {
        this.jobLocation = jobLocation;
    }

    public String getApplicationSource() {
        return applicationSource;
    }
    public void setApplicationSource(String applicationSource) {
        this.applicationSource = applicationSource;
    }

    public LocalDate getAppliedDate() {
        return appliedDate;
    }
    public void setAppliedDate(LocalDate appliedDate) {
        this.appliedDate = appliedDate;
    }

    public JobApplication.Status getStatus() {
        return status;
    }
    public void setStatus(JobApplication.Status status) {
        this.status = status;
    }

    public String getNotes() {
        return notes;
    }
    public void setNotes(String notes) {
        this.notes = notes;
    }
}
