import React, { useState } from "react";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

export default function AddInterview() {
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);

  const candidateIdFromQuery = searchParams.get("candidateId") || "";
  const applicationIdFromQuery = searchParams.get("applicationId") || "";
  const companyNameFromQuery = searchParams.get("companyName") || "";
  const jobTitleFromQuery = searchParams.get("jobTitle") || "";

  const isPrefilledFromApplication = !!candidateIdFromQuery || !!applicationIdFromQuery;

  const [formData, setFormData] = useState({
    candidateId: candidateIdFromQuery,
    applicationId: applicationIdFromQuery,
    companyName: companyNameFromQuery,
    jobTitle: jobTitleFromQuery,
    interviewDate: "",
    interviewType: "",
    status: "",
    feedback: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    const isBlank = (v) => !v || !v.toString().trim();

    if (isBlank(formData.candidateId)) {
      newErrors.candidateId = "Candidate ID is required.";
    } else if (isNaN(Number(formData.candidateId))) {
      newErrors.candidateId = "Candidate ID must be a number.";
    }

    if (isBlank(formData.companyName)) {
      newErrors.companyName = "Company name is required.";
    } else if (formData.companyName.trim().length < 2) {
      newErrors.companyName = "Company name must be at least 2 characters.";
    }

    if (isBlank(formData.jobTitle)) {
      newErrors.jobTitle = "Job title is required.";
    } else if (formData.jobTitle.trim().length < 2) {
      newErrors.jobTitle = "Job title must be at least 2 characters.";
    }

    if (isBlank(formData.interviewDate)) {
      newErrors.interviewDate = "Interview date is required.";
    } else {
      const d = new Date(formData.interviewDate);
      if (Number.isNaN(d.getTime())) {
        newErrors.interviewDate = "Please enter a valid date.";
      }
    }

    if (isBlank(formData.interviewType)) {
      newErrors.interviewType = "Please select an interview type.";
    }

    if (isBlank(formData.status)) {
      newErrors.status = "Please select a status.";
    }

    if (!isBlank(formData.feedback) && formData.feedback.trim().length < 5) {
      newErrors.feedback = "Feedback is too short. Please provide more details.";
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (process.env.NODE_ENV === "test") return;

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const cleanedData = {
      candidateId: Number(formData.candidateId),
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
      await axios.post("http://localhost:8080/api/interviews", cleanedData, {
        headers: { "Content-Type": "application/json" },
      });
      alert("Interview added successfully!");
      navigate("/view");
    } catch (err) {
      console.error("Error adding interview:", err);
      alert("Failed to add interview.");
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">Add Interview</h2>
      <form
        onSubmit={handleSubmit}
        className="border p-4 rounded shadow-sm bg-light"
      >
        <div className="mb-3">
          <label htmlFor="candidateId">Candidate ID</label>
          <input
            id="candidateId"
            type="number"
            name="candidateId"
            value={formData.candidateId}
            onChange={handleChange}
            className={`form-control ${errors.candidateId ? "is-invalid" : ""}`}
            required
            disabled={isPrefilledFromApplication}
          />
          {errors.candidateId && (
            <div className="invalid-feedback">{errors.candidateId}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="applicationId">Application ID (optional)</label>
          <input
            id="applicationId"
            type="number"
            name="applicationId"
            value={formData.applicationId}
            onChange={handleChange}
            className="form-control"
            disabled={isPrefilledFromApplication}
          />
        </div>

        <div className="mb-3">
          <label htmlFor="companyName">Company Name</label>
          <input
            id="companyName"
            type="text"
            name="companyName"
            value={formData.companyName}
            onChange={handleChange}
            className={`form-control ${
              errors.companyName ? "is-invalid" : ""
            }`}
            required
            disabled={isPrefilledFromApplication}
          />
          {errors.companyName && (
            <div className="invalid-feedback">{errors.companyName}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="jobTitle">Job Title</label>
          <input
            id="jobTitle"
            type="text"
            name="jobTitle"
            value={formData.jobTitle}
            onChange={handleChange}
            className={`form-control ${errors.jobTitle ? "is-invalid" : ""}`}
            required
            disabled={isPrefilledFromApplication}
          />
          {errors.jobTitle && (
            <div className="invalid-feedback">{errors.jobTitle}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="interviewDate">Interview Date</label>
          <input
            id="interviewDate"
            type="date"
            name="interviewDate"
            value={formData.interviewDate}
            onChange={handleChange}
            className={`form-control ${
              errors.interviewDate ? "is-invalid" : ""
            }`}
            required
          />
          {errors.interviewDate && (
            <div className="invalid-feedback">{errors.interviewDate}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="interviewType">Interview Type</label>
          <select
            id="interviewType"
            name="interviewType"
            value={formData.interviewType}
            onChange={handleChange}
            className={`form-select ${
              errors.interviewType ? "is-invalid" : ""
            }`}
            required
          >
            <option value="">Select type</option>
            <option value="Online">Online</option>
            <option value="In-Person">In-Person</option>
          </select>
          {errors.interviewType && (
            <div className="invalid-feedback">{errors.interviewType}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="status">Status</label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className={`form-select ${errors.status ? "is-invalid" : ""}`}
            required
          >
            <option value="">Select status</option>
            <option value="SCHEDULED">Scheduled</option>
            <option value="COMPLETED">Completed</option>
            <option value="CANCELLED">Cancelled</option>
          </select>
          {errors.status && (
            <div className="invalid-feedback">{errors.status}</div>
          )}
        </div>

        <div className="mb-3">
          <label htmlFor="feedback">Feedback</label>
          <textarea
            id="feedback"
            name="feedback"
            value={formData.feedback}
            onChange={handleChange}
            rows="3"
            className={`form-control ${errors.feedback ? "is-invalid" : ""}`}
            placeholder="Enter feedback"
          ></textarea>
          {errors.feedback && (
            <div className="invalid-feedback">{errors.feedback}</div>
          )}
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Add Interview
        </button>
      </form>
    </div>
  );
}
