import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Signup({ onAuthSuccess }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
    role: "CANDIDATE", 
    name: "",
    phone: "",
    skills: "",
  });

  const [error, setError] = useState("");

  const isCandidate = formData.role === "CANDIDATE";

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

    if (
      !formData.username.trim() ||
      !formData.email.trim() ||
      !formData.password.trim()
    ) {
      setError("Username, email and password are required.");
      return;
    }

    if (isCandidate && !formData.name.trim()) {
      setError("Name is required for candidate signup.");
      return;
    }

    try {
      const payload = {
        username: formData.username.trim(),
        email: formData.email.trim(),
        password: formData.password,
        role: formData.role,
        name: isCandidate ? formData.name.trim() : null,
        phone: isCandidate ? formData.phone.trim() : null,
        skills: isCandidate ? formData.skills.trim() : null,
      };

      const res = await axios.post(
        "http://localhost:8080/api/auth/signup",
        payload
      );

      if (onAuthSuccess) {
        onAuthSuccess(res.data);
      }

      navigate("/");
    } catch (err) {
      console.error("Signup error:", err);
      if (err.response && typeof err.response.data === "string") {
        setError(err.response.data);
      } else {
        setError("Failed to sign up. Username or email may already be used.");
      }
    }
  };

  return (
    <div className="container mt-4">
      <div className="auth-wrapper">
        <div className="auth-illustration">
          <div className="auth-illustration-badge mb-2">
            <span>🚀</span>
            <span>Plan your interview journey</span>
          </div>
          <h2>Create your account.</h2>
          <p>
            Whether you&apos;re a candidate tracking your job hunt or an
            interviewer managing a pipeline, this workspace keeps everything
            tidy.
          </p>
          <img
            src="https://images.pexels.com/photos/3861964/pexels-photo-3861964.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="People in a meeting"
          />
          <p className="mt-2 small">
            Choose <strong>Candidate</strong> to track your own interviews, or{" "}
            <strong>Interviewer</strong> to manage multiple candidates.
          </p>
        </div>

        <div className="auth-card">
          <h2 className="mb-3">Sign Up</h2>
          <p className="text-muted mb-3">
            Create an account to start organizing your interviews and
            applications.
          </p>

          <form
            onSubmit={handleSubmit}
            className="border p-4 rounded shadow-sm bg-light"
          >
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="mb-3">
              <label className="form-label">User Role</label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="form-select"
              >
                <option value="CANDIDATE">Candidate</option>
                <option value="INTERVIEWER">Interviewer</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Username</label>
              <input
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="form-control"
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
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="form-control"
              />
            </div>

            {isCandidate && (
              <>
                <div className="mb-3">
                  <label className="form-label">Full Name</label>
                  <input
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="form-control"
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
              </>
            )}

            <button type="submit" className="btn btn-primary w-100 mb-2">
              Create Account
            </button>

            <div className="text-center">
              <small>
                Already have an account? <Link to="/login">Login here</Link>
              </small>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
