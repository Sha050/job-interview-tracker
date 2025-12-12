import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";

import Home from "./components/Home";
import AddInterview from "./components/AddInterview";
import ViewInterview from "./components/ViewInterviews";
import UpdateInterview from "./components/EditScheduleEntry";

import CandidatesPage from "./components/CandidatesPage";
import CompaniesPage from "./components/CompaniesPage";
import ApplicationsPage from "./components/ApplicationsPage";
import DocumentsPage from "./components/DocumentsPage";
import CandidateProfile from "./components/CandidateProfile";
import MyInterviews from "./components/MyInterviews";

import Login from "./components/Login";
import Signup from "./components/Signup";

import "./custom-theme.css";

function App() {
  const [role, setRole] = useState(() => {
    const r = localStorage.getItem("role");
    return r === "candidate" || r === "interviewer" ? r : null;
  });

  const [currentCandidateId, setCurrentCandidateId] = useState(() => {
    const id = localStorage.getItem("candidateId");
    return id ? Number(id) : null;
  });

  useEffect(() => {
    role ? localStorage.setItem("role", role) : localStorage.removeItem("role");
  }, [role]);

  useEffect(() => {
    currentCandidateId
      ? localStorage.setItem("candidateId", currentCandidateId)
      : localStorage.removeItem("candidateId");
  }, [currentCandidateId]);

  const handleLogout = () => {
    setRole(null);
    setCurrentCandidateId(null);
  };

  const handleAuthSuccess = ({ role: r, candidateId }) => {
    setRole(r === "CANDIDATE" ? "candidate" : "interviewer");
    setCurrentCandidateId(candidateId || null);
  };

  const isCandidate = role === "candidate";
  const isInterviewer = role === "interviewer";

  return (
    <Router>
      <div className="app-shell">
        <nav className="navbar navbar-expand-lg">
          <div className="container-fluid d-flex justify-content-between align-items-center">

            <div className="d-flex align-items-center gap-3">
              <Link className="navbar-brand" to="/">Dashboard</Link>

              {isCandidate && (
                <>
                  <Link className="nav-link" to="/candidate/profile">My Profile</Link>
                  <Link className="nav-link" to="/applications">My Applications</Link>
                  <Link className="nav-link" to="/documents">My Documents</Link>
                  <Link className="nav-link" to="/my-interviews">My Interviews</Link>
                </>
              )}

              {isInterviewer && (
                <>
                  <Link className="nav-link" to="/candidates">Candidates</Link>
                  <Link className="nav-link" to="/companies">Companies</Link>
                  <Link className="nav-link" to="/applications">Applications</Link>
                  <Link className="nav-link" to="/documents">Documents</Link>
                  <Link className="nav-link" to="/add">Add Interview</Link>
                  <Link className="nav-link" to="/view">View Interviews</Link>
                </>
              )}
            </div>

            <div className="d-flex align-items-center gap-2">
              {role ? (
                <>
                  <span className="small">
                    Logged in as <strong>{isCandidate ? "Candidate" : "Interviewer"}</strong>
                    {isCandidate && currentCandidateId && <> (ID: {currentCandidateId})</>}
                  </span>

                  <button className="btn btn-sm btn-outline-primary" onClick={handleLogout}>
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" className="btn btn-sm btn-outline-primary">Login</Link>
                  <Link to="/signup" className="btn btn-sm btn-light">Sign Up</Link>
                </>
              )}
            </div>

          </div>
        </nav>

        <div className="container mt-4">
          <Routes>
            <Route path="/" element={<Home role={role} currentCandidateId={currentCandidateId} />} />

            <Route path="/login" element={<Login onAuthSuccess={handleAuthSuccess} />} />
            <Route path="/signup" element={<Signup onAuthSuccess={handleAuthSuccess} />} />

            <Route path="/candidate/profile" element={<CandidateProfile currentCandidateId={currentCandidateId} role={role} />} />
            <Route path="/applications" element={<ApplicationsPage role={role} currentCandidateId={currentCandidateId} />} />
            <Route path="/documents" element={<DocumentsPage role={role} currentCandidateId={currentCandidateId} />} />
            <Route path="/my-interviews" element={<MyInterviews role={role} currentCandidateId={currentCandidateId} />} />

            <Route path="/add" element={<AddInterview />} />
            <Route path="/view" element={<ViewInterview />} />
            <Route path="/update/:id" element={<UpdateInterview />} />
            <Route path="/candidates" element={<CandidatesPage />} />
            <Route path="/companies" element={<CompaniesPage />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
