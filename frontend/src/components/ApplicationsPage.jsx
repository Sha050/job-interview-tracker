import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function ApplicationsPage({ role, currentCandidateId }) {
  const navigate = useNavigate();

  const [applications, setApplications] = useState([]);
  const [candidates, setCandidates] = useState([]);
  const [companies, setCompanies] = useState([]);
  const [formData, setFormData] = useState({
    candidateId: "",
    companyId: "",
    jobTitle: "",
    jobLocation: "",
    applicationSource: "",
    appliedDate: "",
    status: "APPLIED",
    notes: "",
  });
  const [loading, setLoading] = useState(true);

  const [searchText, setSearchText] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [page, setPage] = useState(0);
  const pageSize = 5;

  const isCandidateRole = role === "candidate";
  const isInterviewerRole = role === "interviewer";

  const resetListState = () => {
    setApplications([]);
    setCompanies([]);
    setCandidates([]);
    setLoading(false);
    setPage(0);
  };

  const loadData = () => {
    setLoading(true);

    if (isCandidateRole) {
      if (!currentCandidateId) {
        resetListState();
        return;
      }

      Promise.all([
        axios.get(
          `http://localhost:8080/api/applications/candidate/${currentCandidateId}`
        ),
        axios.get("http://localhost:8080/api/companies"),
      ])
        .then(([appsRes, compRes]) => {
          setApplications(appsRes.data || []);
          setCompanies(compRes.data || []);
          setLoading(false);
          setPage(0);
        })
        .catch((err) => {
          console.error("Error loading candidate applications:", err);
          resetListState();
        });
    } else if (isInterviewerRole) {
      Promise.all([
        axios.get("http://localhost:8080/api/applications"),
        axios.get("http://localhost:8080/api/candidates"),
        axios.get("http://localhost:8080/api/companies"),
      ])
        .then(([appsRes, candRes, compRes]) => {
          setApplications(appsRes.data || []);
          setCandidates(candRes.data || []);
          setCompanies(compRes.data || []);
          setLoading(false);
          setPage(0);
        })
        .catch((err) => {
          console.error("Error loading applications:", err);
          resetListState();
        });
    } else {
      setApplications([]);
      setLoading(false);
      setPage(0);
    }
  };

  useEffect(() => {
    loadData();
  }, [role, currentCandidateId]);

  const handleChange = ({ target: { name, value } }) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleAddApplication = (e) => {
    e.preventDefault();

    const candidateIdToUse = isCandidateRole
      ? currentCandidateId
      : formData.candidateId
      ? Number(formData.candidateId)
      : null;

    if (!candidateIdToUse) {
      alert("Candidate is required.");
      return;
    }

    const {
      companyId,
      jobTitle,
      jobLocation,
      applicationSource,
      appliedDate,
      status,
      notes,
    } = formData;

    const payload = {
      candidateId: candidateIdToUse,
      companyId: companyId ? Number(companyId) : null,
      jobTitle,
      jobLocation,
      applicationSource,
      appliedDate: appliedDate || null,
      status,
      notes,
    };

    axios
      .post("http://localhost:8080/api/applications", payload)
      .then(() => {
        setFormData((prev) => ({
          ...prev,
          jobTitle: "",
          jobLocation: "",
          applicationSource: "",
          appliedDate: "",
          status: "APPLIED",
          notes: "",
          ...(isInterviewerRole ? { candidateId: "", companyId: "" } : {}),
        }));
        setSearchText("");
        setStatusFilter("ALL");
        loadData();
      })
      .catch((err) => {
        console.error("Error adding application:", err);
        alert("Failed to add application.");
      });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this application?")) return;
    axios
      .delete(`http://localhost:8080/api/applications/${id}`)
      .then(() => {
        setApplications((prev) => prev.filter((a) => a.applicationId !== id));
      })
      .catch((err) => {
        console.error("Error deleting application:", err);
        alert("Failed to delete application.");
      });
  };

  const handleScheduleInterview = (application) => {
    if (!application.candidate?.id) {
      alert("This application is not linked to a candidate.");
      return;
    }

    const query = new URLSearchParams({
      candidateId: String(application.candidate.id),
      applicationId: String(application.applicationId),
      companyName: application.company?.name || "",
      jobTitle: application.jobTitle || "",
    }).toString();

    navigate(`/add?${query}`);
  };

  const normalizedSearch = searchText.toLowerCase();

  const filteredApplications = applications.filter((a) => {
    const matchesStatus = statusFilter === "ALL" || a.status === statusFilter;
    if (!matchesStatus) return false;

    if (!normalizedSearch) return true;

    const haystack = (
      `${a.candidate?.name || ""} ` +
      `${a.company?.name || ""} ` +
      `${a.jobTitle || ""} ` +
      `${a.applicationSource || ""} ` +
      `${a.status || ""}`
    )
      .toLowerCase()
      .trim();

    return haystack.includes(normalizedSearch);
  });

  const totalItems = filteredApplications.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));
  const currentPage = Math.min(page, totalPages - 1);
  const startIndex = currentPage * pageSize;
  const endIndex = startIndex + pageSize;
  const pageItems = filteredApplications.slice(startIndex, endIndex);

  const handleSearchChange = (e) => {
    setSearchText(e.target.value);
    setPage(0);
  };

  const handleStatusFilterChange = (e) => {
    setStatusFilter(e.target.value);
    setPage(0);
  };

  const handlePrevPage = () => setPage((prev) => Math.max(0, prev - 1));
  const handleNextPage = () =>
    setPage((prev) => Math.min(totalPages - 1, prev + 1));

  if (isCandidateRole && !currentCandidateId) {
    return (
      <div className="container mt-4">
        <h2>My Applications</h2>
        <p className="text-muted">
          Please create your profile first under <strong>My Profile</strong>{" "}
          before applying for jobs.
        </p>
      </div>
    );
  }

  return (
    <div>
      <div className="page-title">
        <h2>{isCandidateRole ? "My Applications" : "Job Applications"}</h2>
        <small>
          {totalItems === 0
            ? "No applications yet"
            : `Showing ${startIndex + 1}–${Math.min(
                endIndex,
                totalItems
              )} of ${totalItems} applications`}
        </small>
      </div>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title mb-3">
            {isCandidateRole ? "Apply for a Job" : "Add Application"}
          </h5>
          <form onSubmit={handleAddApplication} className="row g-3">
            {!isCandidateRole && (
              <div className="col-md-4">
                <label className="form-label">Candidate</label>
                <select
                  name="candidateId"
                  value={formData.candidateId}
                  onChange={handleChange}
                  className="form-select"
                  required
                >
                  <option value="">Select candidate</option>
                  {candidates.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name} (ID: {c.id})
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="col-md-4">
              <label className="form-label">Company</label>
              <select
                name="companyId"
                value={formData.companyId}
                onChange={handleChange}
                className="form-select"
                required
              >
                <option value="">Select company</option>
                {companies.map((c) => (
                  <option key={c.companyId} value={c.companyId}>
                    {c.name} (ID: {c.companyId})
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-4">
              <label className="form-label">Job Title</label>
              <input
                name="jobTitle"
                value={formData.jobTitle}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Job Location</label>
              <input
                name="jobLocation"
                value={formData.jobLocation}
                onChange={handleChange}
                className="form-control"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Source</label>
              <input
                name="applicationSource"
                value={formData.applicationSource}
                onChange={handleChange}
                className="form-control"
                placeholder="LinkedIn, Website, Referral..."
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Applied Date</label>
              <input
                type="date"
                name="appliedDate"
                value={formData.appliedDate}
                onChange={handleChange}
                className="form-control"
              />
            </div>

            {isInterviewerRole && (
              <div className="col-md-4">
                <label className="form-label">Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="form-select"
                >
                  <option value="APPLIED">APPLIED</option>
                  <option value="IN_REVIEW">IN_REVIEW</option>
                  <option value="INTERVIEW_SCHEDULED">
                    INTERVIEW_SCHEDULED
                  </option>
                  <option value="OFFERED">OFFERED</option>
                  <option value="REJECTED">REJECTED</option>
                  <option value="WITHDRAWN">WITHDRAWN</option>
                  <option value="HIRED">HIRED</option>
                </select>
              </div>
            )}

            <div className="col-12">
              <label className="form-label">Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                className="form-control"
                rows="2"
              />
            </div>

            <div className="col-12">
              <button className="btn btn-primary" type="submit">
                {isCandidateRole ? "Submit Application" : "Add Application"}
              </button>
            </div>
          </form>
        </div>
      </div>

      <div className="card mb-3">
        <div className="card-body row g-3 align-items-end">
          <div className="col-md-6">
            <label className="form-label">Search</label>
            <input
              className="form-control"
              placeholder="Search by company, job title, candidate, source..."
              value={searchText}
              onChange={handleSearchChange}
            />
          </div>
          <div className="col-md-3">
            <label className="form-label">Status</label>
            <select
              className="form-select"
              value={statusFilter}
              onChange={handleStatusFilterChange}
            >
              <option value="ALL">All statuses</option>
              <option value="APPLIED">APPLIED</option>
              <option value="IN_REVIEW">IN_REVIEW</option>
              <option value="INTERVIEW_SCHEDULED">INTERVIEW_SCHEDULED</option>
              <option value="OFFERED">OFFERED</option>
              <option value="REJECTED">REJECTED</option>
              <option value="WITHDRAWN">WITHDRAWN</option>
              <option value="HIRED">HIRED</option>
            </select>
          </div>
        </div>
      </div>


      {loading ? (
        <div>Loading applications...</div>
      ) : totalItems === 0 ? (
        <div className="empty-state">No applications found.</div>
      ) : filteredApplications.length === 0 ? (
        <div className="empty-state">
          No applications match the current filters.
        </div>
      ) : (
        <>
          <table className="table table-bordered table-striped table-hover">
            <thead className="table-light">
              <tr>
                <th>ID</th>
                {isInterviewerRole && <th>Candidate</th>}
                <th>Company</th>
                <th>Job Title</th>
                <th>Location</th>
                <th>Status</th>
                <th>Applied Date</th>
                <th>Source</th>
                <th>Notes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {pageItems.map((a) => (
                <tr key={a.applicationId}>
                  <td>{a.applicationId}</td>
                  {isInterviewerRole && (
                    <td>{a.candidate ? a.candidate.name : "-"}</td>
                  )}
                  <td>{a.company ? a.company.name : "-"}</td>
                  <td>{a.jobTitle}</td>
                  <td>{a.jobLocation}</td>
                  <td>
                    <span className={`badge-status ${a.status}`}>
                      {a.status}
                    </span>
                  </td>
                  <td>{a.appliedDate}</td>
                  <td>{a.applicationSource}</td>
                  <td>{a.notes}</td>
                  <td>
                    <div className="d-flex flex-column gap-1">
                      {isInterviewerRole && (
                        <button
                          className="btn btn-sm btn-outline-primary"
                          onClick={() => handleScheduleInterview(a)}
                        >
                          Schedule Interview
                        </button>
                      )}
                      <button
                        className="btn btn-sm btn-outline-danger"
                        onClick={() => handleDelete(a.applicationId)}
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="d-flex justify-content-between align-items-center mt-2">
            <small className="text-muted">
              Page {currentPage + 1} of {totalPages}
            </small>
            <div className="d-flex gap-2">
              <button
                className="btn btn-sm btn-light"
                onClick={handlePrevPage}
                disabled={currentPage === 0}
              >
                ‹ Prev
              </button>
              <button
                className="btn btn-sm btn-light"
                onClick={handleNextPage}
                disabled={currentPage >= totalPages - 1}
              >
                Next ›
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
