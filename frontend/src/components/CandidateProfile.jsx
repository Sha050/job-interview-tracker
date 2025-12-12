import React, { useEffect, useState } from "react";
import axios from "axios";

export default function CandidateProfile({ currentCandidateId, role }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    experienceInMonths: "",
    resumeUrl: "",
    notes: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const isCandidate = role === "candidate";

  useEffect(() => {
    setError("");
    setMessage("");

    if (!isCandidate) {
      setLoading(false);
      return;
    }

    if (!currentCandidateId) {
      setLoading(false);
      setError(
        "No candidate profile linked to your account. Please contact administrator."
      );
      return;
    }

    setLoading(true);
    axios
      .get(`http://localhost:8080/api/candidates/${currentCandidateId}`)
      .then(({ data: c }) => {
        setFormData({
          name: c.name || "",
          email: c.email || "",
          phone: c.phone || "",
          skills: c.skills || "",
          experienceInMonths:
            c.experienceInMonths == null ? "" : String(c.experienceInMonths),
          resumeUrl: c.resumeUrl || "",
          notes: c.notes || "",
        });
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading candidate profile:", err);
        setError("Failed to load profile.");
        setLoading(false);
      });
  }, [currentCandidateId, isCandidate]);

  const handleChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError("");
    setMessage("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isCandidate || !currentCandidateId) return;

    setSaving(true);
    setError("");
    setMessage("");

    const {
      name,
      email,
      phone,
      skills,
      experienceInMonths,
      resumeUrl,
      notes,
    } = formData;

    try {
      const payload = {
        name: name.trim(),
        email: email.trim(),
        phone: phone.trim(),
        skills: skills.trim(),
        experienceInMonths: experienceInMonths
          ? Number(experienceInMonths)
          : null,
        resumeUrl: resumeUrl.trim(),
        notes: notes.trim(),
      };

      await axios.put(
        `http://localhost:8080/api/candidates/${currentCandidateId}`,
        payload
      );

      setMessage("Profile updated successfully.");
    } catch (err) {
      console.error("Error saving profile:", err);
      setError("Failed to save profile.");
    } finally {
      setSaving(false);
    }
  };

  if (!isCandidate) {
    return (
      <div className="container mt-4">
        <h2>Candidate Profile</h2>
        <p className="text-muted">
          You are logged in as <strong>Interviewer</strong>. Candidate profile
          is only available for candidate accounts.
        </p>
      </div>
    );
  }

  if (!currentCandidateId) {
    return (
      <div className="container mt-4">
        <h2>My Profile</h2>
        <p className="text-muted">
          No candidate profile is linked to your account. Please contact the
          administrator if this is unexpected.
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="container mt-4">
        <h2>My Profile</h2>
        <p>Loading profile...</p>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-3">My Profile</h2>

      {error && <div className="alert alert-danger">{error}</div>}
      {message && <div className="alert alert-success">{message}</div>}

      <form
        onSubmit={handleSubmit}
        className="border p-4 rounded shadow-sm bg-light"
      >
        <div className="mb-3">
          <label className="form-label">Full Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="form-control"
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Phone</label>
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="form-control"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Skills</label>
          <input
            name="skills"
            value={formData.skills}
            onChange={handleChange}
            className="form-control"
            placeholder="Java, Spring Boot, React..."
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Experience (in months)</label>
          <input
            type="number"
            name="experienceInMonths"
            value={formData.experienceInMonths}
            onChange={handleChange}
            className="form-control"
            min="0"
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Resume URL</label>
          <input
            name="resumeUrl"
            value={formData.resumeUrl}
            onChange={handleChange}
            className="form-control"
            placeholder="https://..."
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Notes</label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            className="form-control"
            rows="3"
          />
        </div>

        <button type="submit" className="btn btn-primary" disabled={saving}>
          {saving ? "Saving..." : "Save Profile"}
        </button>
      </form>
    </div>
  );
}
