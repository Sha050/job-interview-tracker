package com.examly.springapp.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.examly.springapp.model.JobApplication;

@Repository
public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {

    List<JobApplication> findByCandidate_Id(Long candidateId);

    List<JobApplication> findByCompany_CompanyId(Long companyId);

    List<JobApplication> findByStatus(JobApplication.Status status);

    long countByStatus(JobApplication.Status status);
}
