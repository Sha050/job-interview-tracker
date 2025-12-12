import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

export default function Login({ onAuthSuccess }) {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const [error, setError] = useState("");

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

    if (!formData.username.trim() || !formData.password.trim()) {
      setError("Username and password are required.");
      return;
    }

    try {
      const res = await axios.post("http://localhost:8080/api/auth/login", {
        username: formData.username.trim(),
        password: formData.password,
      });

      if (onAuthSuccess) {
        onAuthSuccess(res.data);
      }

      navigate("/");
    } catch (err) {
      console.error("Login error:", err);
      setError("Invalid username or password.");
    }
  };

  return (
    <div className="container mt-4">
      <div className="auth-wrapper">
        <div className="auth-illustration">
          <div className="auth-illustration-badge mb-2">
            <span>🕒</span>
            <span>Designed for busy interview seasons</span>
          </div>
          <h2>Welcome back.</h2>
          <p>
            Pick up where you left off. Continue tracking your applications,
            interviews and candidates without losing context.
          </p>
          <img
            src="https://images.pexels.com/photos/1181533/pexels-photo-1181533.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="People working around desks"
          />
          <p className="mt-2 small">
            Pro tip: keep your interview notes updated right after each round
            while the details are still fresh.
          </p>
        </div>

        <div className="auth-card">
          <h2 className="mb-3">Login</h2>
          <p className="text-muted mb-3">
            Use your registered username and password to access your dashboard.
          </p>

          <form
            onSubmit={handleSubmit}
            className="border p-4 rounded shadow-sm bg-light"
          >
            {error && <div className="alert alert-danger">{error}</div>}

            <div className="mb-3">
              <label className="form-label">Username</label>
              <input
                name="username"
                value={formData.username}
                onChange={handleChange}
                className="form-control"
                autoComplete="username"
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
                autoComplete="current-password"
              />
            </div>

            <button type="submit" className="btn btn-primary w-100 mb-2">
              Login
            </button>

            <div className="text-center">
              <small>
                Don&apos;t have an account?{" "}
                <Link to="/signup">Sign up here</Link>
              </small>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
