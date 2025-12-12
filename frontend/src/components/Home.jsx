import React from "react";
import { Link } from "react-router-dom";

export default function Home({ role, currentCandidateId }) {
  const isCandidate = role === "candidate";
  const isInterviewer = role === "interviewer";

  return (
    <div className="container mt-3">
      <div className="home-hero">
        <div className="home-hero-text">
          <div className="home-hero-chip mb-2">
            <span>✨</span>
            <span>Stay on top of every interview</span>
          </div>
          <h1>Job Interview Tracker</h1>
          <p>
            A single place to organize candidates, applications, interviews, and
            documents without losing your mind right before the deadline.
          </p>

          {!role ? (
            <div className="d-flex gap-2 mt-2">
              <Link to="/signup" className="btn btn-primary">
                Get Started
              </Link>
              <Link to="/login" className="btn btn-light">
                Already have an account?
              </Link>
            </div>
          ) : (
            <p className="text-muted mt-2 mb-0">
              You&apos;re logged in as{" "}
              <strong>{isCandidate ? "Candidate" : "Interviewer"}</strong>
              {isCandidate && currentCandidateId && (
                <> · Candidate ID: {currentCandidateId}</>
              )}
            </p>
          )}
        </div>

        <div className="home-hero-illustration">
          <img
            src="https://images.pexels.com/photos/1181675/pexels-photo-1181675.jpeg?auto=compress&cs=tinysrgb&w=1200"
            alt="Team collaborating around laptops"
          />
          <div className="home-hero-pill">
            <span>📅</span>
            <span>Track interviews, never miss a round</span>
          </div>
        </div>
      </div>

      {isCandidate && (
        <div className="row g-3">
          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">My Profile</h5>
                <p className="card-text">
                  Manage your profile, contact details and skill set visible to
                  interviewers.
                </p>
                <Link to="/candidate/profile" className="btn btn-primary btn-sm">
                  Go to Profile
                </Link>
                {currentCandidateId && (
                  <p className="mt-2 mb-0 text-muted small">
                    Linked Candidate ID: <strong>{currentCandidateId}</strong>
                  </p>
                )}
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">My Applications</h5>
                <p className="card-text">
                  See every job you&apos;ve applied for and what stage you&apos;re
                  in right now.
                </p>
                <Link to="/applications" className="btn btn-primary btn-sm">
                  View Applications
                </Link>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">My Interviews</h5>
                <p className="card-text">
                  All your scheduled and past interviews in one clean list.
                </p>
                <Link to="/my-interviews" className="btn btn-primary btn-sm">
                  View Interviews
                </Link>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">My Documents</h5>
                <p className="card-text">
                  Keep your resumes, portfolios, and other resources organized.
                </p>
                <Link to="/documents" className="btn btn-primary btn-sm">
                  Manage Documents
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {isInterviewer && (
        <div className="row g-3">
          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">Candidates</h5>
                <p className="card-text">
                  Browse all candidates and their profiles in a single view.
                </p>
                <Link to="/candidates" className="btn btn-primary btn-sm">
                  Manage Candidates
                </Link>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">Companies</h5>
                <p className="card-text">
                  Keep track of every company you&apos;re hiring/interviewing for.
                </p>
                <Link to="/companies" className="btn btn-primary btn-sm">
                  Manage Companies
                </Link>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">Applications</h5>
                <p className="card-text">
                  View applications across candidates and update their stages.
                </p>
                <Link to="/applications" className="btn btn-primary btn-sm">
                  View Applications
                </Link>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">Interviews</h5>
                <p className="card-text">
                  Schedule rounds and manage feedback from one interface.
                </p>
                <div className="d-flex gap-2">
                  <Link to="/add" className="btn btn-primary btn-sm">
                    Add Interview
                  </Link>
                  <Link to="/view" className="btn btn-light btn-sm">
                    View Interviews
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100">
              <div className="card-body">
                <h5 className="card-title">Documents</h5>
                <p className="card-text">
                  Quickly reference candidate resumes and other materials.
                </p>
                <Link to="/documents" className="btn btn-primary btn-sm">
                  View Documents
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {!role && (
        <div className="mt-4 empty-state">
          <p className="mb-0">
            Login as a <strong>Candidate</strong> to track your job search, or as an{" "}
            <strong>Interviewer</strong> to manage your pipeline.
          </p>
        </div>
      )}
    </div>
  );
}
