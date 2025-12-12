import React, { useEffect, useState } from "react";
import axios from "axios";

export default function MyInterviews({ role, currentCandidateId }) {
  const [interviews, setInterviews] = useState([]);
  const [loading, setLoading] = useState(true);

  const isCandidate = role === "candidate";

  useEffect(() => {
    if (!isCandidate) {
      setInterviews([]);
      setLoading(false);
      return;
    }

    if (!currentCandidateId) {
      setInterviews([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    axios
      .get(
        `http://localhost:8080/api/interviews/candidate/${currentCandidateId}`
      )
      .then((res) => {
        const data = Array.isArray(res.data) ? res.data : res.data.content || [];
        setInterviews(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading interviews:", err);
        setInterviews([]);
        setLoading(false);
      });
  }, [isCandidate, currentCandidateId]);

  if (!isCandidate) {
    return (
      <div className="container mt-4">
        <h2>My Interviews</h2>
        <p className="text-muted">
          You are logged in as <strong>Interviewer</strong>. This page is only
          for candidates. Please use <strong>View Interviews</strong> instead.
        </p>
      </div>
    );
  }

  if (!currentCandidateId) {
    return (
      <div className="container mt-4">
        <h2>My Interviews</h2>
        <p className="text-muted">
          No candidate profile linked. Please make sure your account was created
          correctly.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container mt-4">
        <h2>My Interviews</h2>
        <p>Loading interviews...</p>
      </div>
    );
  }

  if (interviews.length === 0) {
    return (
      <div className="container mt-4">
        <h2>My Interviews</h2>
        <p>No interviews found.</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-3">My Interviews</h2>
      <table className="table table-bordered table-striped table-hover">
        <thead className="table-light">
          <tr>
            <th>ID</th>
            <th>Company</th>
            <th>Job Title</th>
            <th>Interview Date</th>
            <th>Type</th>
            <th>Status</th>
            <th>Feedback</th>
          </tr>
        </thead>
        <tbody>
          {interviews.map((i) => (
            <tr key={i.interviewId}>
              <td>{i.interviewId}</td>
              <td>{i.companyName || (i.company && i.company.name) || "-"}</td>
              <td>{i.jobTitle}</td>
              <td>{i.interviewDate}</td>
              <td>{i.interviewType}</td>
              <td>{i.status}</td>
              <td>{i.feedback}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
