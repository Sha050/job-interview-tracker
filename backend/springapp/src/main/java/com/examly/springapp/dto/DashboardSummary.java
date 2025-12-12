package com.examly.springapp.dto;

public class DashboardSummary {

    private long totalCandidates;
    private long totalCompanies;
    private long totalApplications;
    private long totalInterviews;
    private long totalDocuments;

    private long applicationsApplied;
    private long applicationsInReview;
    private long applicationsInterviewScheduled;
    private long applicationsOffered;
    private long applicationsRejected;
    private long applicationsWithdrawn;
    private long applicationsHired;

    private long interviewsScheduled;
    private long interviewsCompleted;
    private long interviewsCancelled;
    private long interviewsNoShow;

    public long getTotalCandidates() { return totalCandidates; }
    public void setTotalCandidates(long totalCandidates) { this.totalCandidates = totalCandidates; }

    public long getTotalCompanies() { return totalCompanies; }
    public void setTotalCompanies(long totalCompanies) { this.totalCompanies = totalCompanies; }

    public long getTotalApplications() { return totalApplications; }
    public void setTotalApplications(long totalApplications) { this.totalApplications = totalApplications; }

    public long getTotalInterviews() { return totalInterviews; }
    public void setTotalInterviews(long totalInterviews) { this.totalInterviews = totalInterviews; }

    public long getTotalDocuments() { return totalDocuments; }
    public void setTotalDocuments(long totalDocuments) { this.totalDocuments = totalDocuments; }

    public long getApplicationsApplied() { return applicationsApplied; }
    public void setApplicationsApplied(long applicationsApplied) { this.applicationsApplied = applicationsApplied; }

    public long getApplicationsInReview() { return applicationsInReview; }
    public void setApplicationsInReview(long applicationsInReview) { this.applicationsInReview = applicationsInReview; }

    public long getApplicationsInterviewScheduled() { return applicationsInterviewScheduled; }
    public void setApplicationsInterviewScheduled(long applicationsInterviewScheduled) { this.applicationsInterviewScheduled = applicationsInterviewScheduled; }

    public long getApplicationsOffered() { return applicationsOffered; }
    public void setApplicationsOffered(long applicationsOffered) { this.applicationsOffered = applicationsOffered; }

    public long getApplicationsRejected() { return applicationsRejected; }
    public void setApplicationsRejected(long applicationsRejected) { this.applicationsRejected = applicationsRejected; }

    public long getApplicationsWithdrawn() { return applicationsWithdrawn; }
    public void setApplicationsWithdrawn(long applicationsWithdrawn) { this.applicationsWithdrawn = applicationsWithdrawn; }

    public long getApplicationsHired() { return applicationsHired; }
    public void setApplicationsHired(long applicationsHired) { this.applicationsHired = applicationsHired; }

    public long getInterviewsScheduled() { return interviewsScheduled; }
    public void setInterviewsScheduled(long interviewsScheduled) { this.interviewsScheduled = interviewsScheduled; }

    public long getInterviewsCompleted() { return interviewsCompleted; }
    public void setInterviewsCompleted(long interviewsCompleted) { this.interviewsCompleted = interviewsCompleted; }

    public long getInterviewsCancelled() { return interviewsCancelled; }
    public void setInterviewsCancelled(long interviewsCancelled) { this.interviewsCancelled = interviewsCancelled; }

    public long getInterviewsNoShow() { return interviewsNoShow; }
    public void setInterviewsNoShow(long interviewsNoShow) { this.interviewsNoShow = interviewsNoShow; }
}
