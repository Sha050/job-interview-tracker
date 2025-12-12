package com.examly.springapp.repository;

import com.examly.springapp.model.Interview;
import com.examly.springapp.model.Interview.Status;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface InterviewRepository extends JpaRepository<Interview, Long> {

    List<Interview> findByStatus(Status status);

    Page<Interview> findByStatus(Status status, Pageable pageable);

    Page<Interview> findByCompanyNameContainingIgnoreCase(String company, Pageable pageable);

    Page<Interview> findByCandidate_Id(Long candidateId, Pageable pageable);

    // NEW: by application
    Page<Interview> findByJobApplication_ApplicationId(Long applicationId, Pageable pageable);

    List<Interview> findByInterviewDateBetween(LocalDate start, LocalDate end);

    long countByStatus(Interview.Status status);

}
