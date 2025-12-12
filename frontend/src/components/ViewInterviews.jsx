import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

export default function ViewInterviews({ interviews: propInterviews }) {
  const [interviews, setInterviews] = useState([]);

  useEffect(() => {
    if (propInterviews !== undefined) {
      setInterviews(propInterviews || []);
      return;
    }

    axios
      .get("http://localhost:8080/api/interviews?page=0&size=50")
      .then((res) => {
        if (Array.isArray(res.data)) {
          setInterviews(res.data);
        } else if (Array.isArray(res.data.content)) {
          setInterviews(res.data.content);
        } else {
          console.error("Unexpected response format:", res.data);
          setInterviews([]);
        }
      })
      .catch((err) => {
        console.error("Error fetching interviews:", err);
        setInterviews([]);
      });
  }, [propInterviews]);

  if (!interviews || interviews.length === 0) {
    return <div className="container mt-4">No interviews found</div>;
  }

  const handleDelete = async (interviewId) => {
    if (window.confirm("Are you sure you want to delete this interview?")) {
      try {
        await axios.delete(
          `http://localhost:8080/api/interviews/${interviewId}`
        );
        setInterviews((prev) =>
          prev.filter((item) => item.interviewId !== interviewId)
        );
      } catch (err) {
        console.error("Error deleting interview:", err);
        alert("Failed to delete interview.");
      }
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">All Interviews</h2>
      <table className="table table-bordered table-striped table-hover">
        <thead className="table-primary">
          <tr>
            <th>ID</th>
            <th>Candidate</th>
            <th>Company</th>
            <th>Job Title</th>
            <th>Date</th>
            <th>Type</th>
            <th>Status</th>
            <th>Feedback</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {interviews.map((interview) => (
            <tr key={interview.interviewId}>
              <td>{interview.interviewId}</td>
              <td>{interview.candidateName}</td>
              <td>{interview.companyName}</td>
              <td>{interview.jobTitle}</td>
              <td>{interview.interviewDate}</td>
              <td>{interview.interviewType}</td>
              <td>{interview.status}</td>
              <td>{interview.feedback}</td>
              <td>
                <div className="d-flex gap-2">
                  <Link
                    to={`/update/${interview.interviewId}`}
                    className="btn btn-sm btn-outline-primary"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => handleDelete(interview.interviewId)}
                    className="btn btn-sm btn-outline-danger"
                  >
                    Delete
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
