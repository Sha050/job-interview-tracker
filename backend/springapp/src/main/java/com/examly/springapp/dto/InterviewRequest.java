package com.examly.springapp.dto;

import com.examly.springapp.model.Interview;

import javax.validation.constraints.NotBlank;
import javax.validation.constraints.NotNull;
import java.time.LocalDate;

public class InterviewRequest {

    @NotNull(message = "candidateId is required")
    private Long candidateId;

    // NEW: optional application id
    private Long applicationId;

    @NotBlank
    private String companyName;

    private String jobTitle;

    @NotNull
    private LocalDate interviewDate;

    private String interviewType;

    private Interview.Status status;

    private String feedback;

    public Long getCandidateId() { return candidateId; }
    public void setCandidateId(Long candidateId) { this.candidateId = candidateId; }

    public Long getApplicationId() { return applicationId; }
    public void setApplicationId(Long applicationId) { this.applicationId = applicationId; }

    public String getCompanyName() { return companyName; }
    public void setCompanyName(String companyName) { this.companyName = companyName; }

    public String getJobTitle() { return jobTitle; }
    public void setJobTitle(String jobTitle) { this.jobTitle = jobTitle; }

    public LocalDate getInterviewDate() { return interviewDate; }
    public void setInterviewDate(LocalDate interviewDate) { this.interviewDate = interviewDate; }

    public String getInterviewType() { return interviewType; }
    public void setInterviewType(String interviewType) { this.interviewType = interviewType; }

    public Interview.Status getStatus() { return status; }
    public void setStatus(Interview.Status status) { this.status = status; }

    public String getFeedback() { return feedback; }
    public void setFeedback(String feedback) { this.feedback = feedback; }
}
