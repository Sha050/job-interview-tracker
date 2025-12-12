import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditScheduleEntry() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    candidateId: "",
    applicationId: "",
    companyName: "",
    jobTitle: "",
    interviewDate: "",
    interviewType: "",
    status: "",
    feedback: "",
  });

  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get(`http://localhost:8080/api/interviews/${id}`)
      .then((res) => {
        setFormData({
          candidateId: res.data.candidateId || "",
          applicationId: res.data.applicationId || "",
          companyName: res.data.companyName || "",
          jobTitle: res.data.jobTitle || "",
          interviewDate: res.data.interviewDate || "",
          interviewType: res.data.interviewType || "",
          status: res.data.status || "",
          feedback: res.data.feedback || "",
        });
      })
      .catch((err) => {
        console.error("Error loading interview:", err);
        alert("Interview not found!");
        navigate("/view");
      });
  }, [id, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      candidateId: formData.candidateId
        ? Number(formData.candidateId)
        : null,
      applicationId: formData.applicationId
        ? Number(formData.applicationId)
        : null,
      companyName: formData.companyName.trim(),
      jobTitle: formData.jobTitle.trim(),
      interviewDate: formData.interviewDate,
      interviewType: formData.interviewType,
      status: formData.status,
      feedback: formData.feedback.trim(),
    };

    try {
      await axios.put(`http://localhost:8080/api/interviews/${id}`, payload);
      alert("Interview updated successfully!");
      navigate("/view");
    } catch (err) {
      console.error("Error updating interview:", err);
      setError("Failed to update interview.");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Edit Interview</h2>

      {error && <div className="alert alert-danger">{error}</div>}

      <form
        onSubmit={handleSubmit}
        className="border p-4 rounded shadow-sm bg-light"
      >
        <div className="mb-3">
          <label>Candidate ID</label>
          <input
            type="number"
            name="candidateId"
            value={formData.candidateId}
            onChange={handleChange}
            className="form-control"
            disabled
          />
        </div>

        <div className="mb-3">
          <label>Application ID (optional)</label>
          <input
            type="number"
            name="applicationId"
            value={formData.applicationId}
            onChange={handleChange}
            className="form-control"
            disabled
          />
        </div>

        <div className="mb-3">
          <label>Company Name</label>
          <input
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <label>Job Title</label>
          <input
            type="text"
            name="jobTitle"
            value={formData.jobTitle}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <label>Interview Date</label>
          <input
            type="date"
            name="interviewDate"
            value={formData.interviewDate}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <label>Interview Type</label>
          <select
            name="interviewType"
            value={formData.interviewType}
            onChange={handleChange}
            className="form-select"
          >
            <option value="">Select type</option>
            <option value="Online">Online</option>
            <option value="In-Person">In-Person</option>
          </select>
        </div>

        <div className="mb-3">
          <label>Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="form-select"
            required
          >
            <option value="">Select status</option>
            <option value="SCHEDULED">Scheduled</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
        </div>

        <div className="mb-3">
          <label>Feedback</label>
          <textarea
            name="feedback"
            value={formData.feedback}
            onChange={handleChange}
            rows="3"
            className="form-control"
          ></textarea>
        </div>

        <button type="submit" className="btn btn-success w-100">
          Save Changes
        </button>
      </form>
    </div>
  );
}
