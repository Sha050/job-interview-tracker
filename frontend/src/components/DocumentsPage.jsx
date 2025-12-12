import React, { useEffect, useState } from "react";
import axios from "axios";

export default function DocumentsPage({ role, currentCandidateId }) {
  const [documents, setDocuments] = useState([]);
  const [candidates, setCandidates] = useState([]);

  const [formData, setFormData] = useState({
    candidateId: "",
    name: "",
    type: "RESUME",
    fileUrl: "",
    notes: "",
  });

  const [loading, setLoading] = useState(true);

  const isCandidateRole = role === "candidate";
  const isInterviewerRole = role === "interviewer";

  const loadData = () => {
    setLoading(true);

    if (isCandidateRole) {
      if (!currentCandidateId) {
        setDocuments([]);
        setLoading(false);
        return;
      }

      axios
        .get(`http://localhost:8080/api/documents/candidate/${currentCandidateId}`)
        .then((res) => {
          setDocuments(res.data || []);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error loading candidate documents:", err);
          setDocuments([]);
          setLoading(false);
        });
    } else if (isInterviewerRole) {
      Promise.all([
        axios.get("http://localhost:8080/api/documents"),
        axios.get("http://localhost:8080/api/candidates"),
      ])
        .then(([docsRes, candRes]) => {
          setDocuments(docsRes.data || []);
          setCandidates(candRes.data || []);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error loading documents/candidates:", err);
          setDocuments([]);
          setCandidates([]);
          setLoading(false);
        });
    } else {
      setDocuments([]);
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [role, currentCandidateId]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddDocument = (e) => {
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

    const payload = {
      candidateId: candidateIdToUse,
      name: formData.name,
      type: formData.type,
      fileUrl: formData.fileUrl,
      notes: formData.notes,
    };

    axios
      .post("http://localhost:8080/api/documents", payload)
      .then(() => {
        setFormData((prev) => ({
          ...prev,
          name: "",
          type: "RESUME",
          fileUrl: "",
          notes: "",
          ...(isInterviewerRole ? { candidateId: "" } : {}),
        }));
        loadData();
      })
      .catch((err) => {
        console.error("Error adding document:", err);
        alert("Failed to add document.");
      });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this document?")) return;
    axios
      .delete(`http://localhost:8080/api/documents/${id}`)
      .then(() => {
        setDocuments((prev) => prev.filter((d) => d.documentId !== id));
      })
      .catch((err) => {
        console.error("Error deleting document:", err);
        alert("Failed to delete document.");
      });
  };

  if (isCandidateRole && !currentCandidateId) {
    return (
      <div className="container mt-4">
        <h2>My Documents</h2>
        <p className="text-muted">
          Please create your profile first under <strong>My Profile</strong> before uploading documents.
        </p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="mb-4 text-center">
        {isCandidateRole ? "My Documents" : "Documents"}
      </h2>
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title mb-3">
            {isCandidateRole ? "Upload Document" : "Add Document"}
          </h5>
          <form onSubmit={handleAddDocument} className="row g-3">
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
              <label className="form-label">Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                placeholder="Main Resume, Cover Letter..."
                required
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Type</label>
              <select
                name="type"
                value={formData.type}
                onChange={handleChange}
                className="form-select"
              >
                <option value="RESUME">RESUME</option>
                <option value="COVER_LETTER">COVER_LETTER</option>
                <option value="CERTIFICATE">CERTIFICATE</option>
                <option value="OTHER">OTHER</option>
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label">File URL</label>
              <input
                name="fileUrl"
                value={formData.fileUrl}
                onChange={handleChange}
                className="form-control"
                placeholder="https://..."
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label">Notes</label>
              <textarea
                name="notes"
                value={formData.notes}
                onChange={handleChange}
                className="form-control"
                rows="2"
              ></textarea>
            </div>

            <div className="col-12">
              <button className="btn btn-primary" type="submit">
                {isCandidateRole ? "Upload" : "Add Document"}
              </button>
            </div>
          </form>
        </div>
      </div>

      {loading ? (
        <div>Loading documents...</div>
      ) : documents.length === 0 ? (
        <div>No documents found.</div>
      ) : (
        <table className="table table-bordered table-striped table-hover">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              {isInterviewerRole && <th>Candidate</th>}
              <th>Name</th>
              <th>Type</th>
              <th>File</th>
              <th>Uploaded At</th>
              <th>Notes</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((d) => (
              <tr key={d.documentId}>
                <td>{d.documentId}</td>
                {isInterviewerRole && (
                  <td>{d.candidate ? d.candidate.name : "-"}</td>
                )}
                <td>{d.name}</td>
                <td>{d.type}</td>
                <td>
                  {d.fileUrl ? (
                    <a href={d.fileUrl} target="_blank" rel="noreferrer">
                      Open
                    </a>
                  ) : (
                    "-"
                  )}
                </td>
                <td>{d.uploadedAt}</td>
                <td>{d.notes}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(d.documentId)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}
