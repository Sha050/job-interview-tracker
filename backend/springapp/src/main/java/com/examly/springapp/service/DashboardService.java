package com.examly.springapp.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.examly.springapp.dto.DashboardSummary;
import com.examly.springapp.model.Interview;
import com.examly.springapp.model.JobApplication;
import com.examly.springapp.repository.CandidateRepository;
import com.examly.springapp.repository.CompanyRepository;
import com.examly.springapp.repository.DocumentRepository;
import com.examly.springapp.repository.InterviewRepository;
import com.examly.springapp.repository.JobApplicationRepository;

@Service
public class DashboardService {

    @Autowired
    private CandidateRepository candidateRepository;

    @Autowired
    private CompanyRepository companyRepository;

    @Autowired
    private JobApplicationRepository jobApplicationRepository;

    @Autowired
    private InterviewRepository interviewRepository;

    @Autowired
    private DocumentRepository documentRepository;

    public DashboardSummary getSummary() {
        DashboardSummary s = new DashboardSummary();

        s.setTotalCandidates(candidateRepository.count());
        s.setTotalCompanies(companyRepository.count());
        s.setTotalApplications(jobApplicationRepository.count());
        s.setTotalInterviews(interviewRepository.count());
        s.setTotalDocuments(documentRepository.count());

        s.setApplicationsApplied(jobApplicationRepository.countByStatus(JobApplication.Status.APPLIED));
        s.setApplicationsInReview(jobApplicationRepository.countByStatus(JobApplication.Status.IN_REVIEW));
        s.setApplicationsInterviewScheduled(jobApplicationRepository.countByStatus(JobApplication.Status.INTERVIEW_SCHEDULED));
        s.setApplicationsOffered(jobApplicationRepository.countByStatus(JobApplication.Status.OFFERED));
        s.setApplicationsRejected(jobApplicationRepository.countByStatus(JobApplication.Status.REJECTED));
        s.setApplicationsWithdrawn(jobApplicationRepository.countByStatus(JobApplication.Status.WITHDRAWN));
        s.setApplicationsHired(jobApplicationRepository.countByStatus(JobApplication.Status.HIRED));

        s.setInterviewsScheduled(interviewRepository.countByStatus(Interview.Status.SCHEDULED));
        s.setInterviewsCompleted(interviewRepository.countByStatus(Interview.Status.COMPLETED));
        s.setInterviewsCancelled(interviewRepository.countByStatus(Interview.Status.CANCELLED));
        s.setInterviewsNoShow(interviewRepository.countByStatus(Interview.Status.NO_SHOW));

        return s;
    }
}
