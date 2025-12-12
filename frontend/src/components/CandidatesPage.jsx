import React, { useEffect, useState } from "react";
import axios from "axios";

export default function CandidatesPage() {
  const [candidates, setCandidates] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    skills: "",
    experienceInMonths: "",
    resumeUrl: "",
  });

  const [loading, setLoading] = useState(true);

  const loadCandidates = () => {
    setLoading(true);
    axios
      .get("http://localhost:8080/api/candidates")
      .then((res) => {
        setCandidates(res.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching candidates:", err);
        setCandidates([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadCandidates();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddCandidate = (e) => {
    e.preventDefault();
    const payload = {
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      skills: formData.skills,
      experienceInMonths: formData.experienceInMonths
        ? Number(formData.experienceInMonths)
        : null,
      resumeUrl: formData.resumeUrl,
    };

    axios
      .post("http://localhost:8080/api/candidates", payload)
      .then(() => {
        setFormData({
          name: "",
          email: "",
          phone: "",
          skills: "",
          experienceInMonths: "",
          resumeUrl: "",
        });
        loadCandidates();
      })
      .catch((err) => {
        console.error("Error adding candidate:", err);
        alert("Failed to add candidate.");
      });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this candidate?")) return;
    axios
      .delete(`http://localhost:8080/api/candidates/${id}`)
      .then(() => {
        setCandidates((prev) => prev.filter((c) => c.id !== id));
      })
      .catch((err) => {
        console.error("Error deleting candidate:", err);
        alert("Failed to delete candidate.");
      });
  };

  return (
    <div>
      <h2 className="mb-4 text-center">Candidates</h2>
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title mb-3">Add Candidate</h5>
          <form onSubmit={handleAddCandidate} className="row g-3">
            <div className="col-md-4">
              <label className="form-label">Name</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Email</label>
              <input
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                className="form-control"
                required
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Phone</label>
              <input
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="form-control"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Skills</label>
              <input
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                className="form-control"
                placeholder="Java, Spring Boot, React"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Experience (months)</label>
              <input
                name="experienceInMonths"
                type="number"
                value={formData.experienceInMonths}
                onChange={handleChange}
                className="form-control"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Resume URL</label>
              <input
                name="resumeUrl"
                value={formData.resumeUrl}
                onChange={handleChange}
                className="form-control"
                placeholder="https://..."
              />
            </div>

            <div className="col-12">
              <button className="btn btn-primary" type="submit">
                Add Candidate
              </button>
            </div>
          </form>
        </div>
      </div>

      {loading ? (
        <div>Loading candidates...</div>
      ) : candidates.length === 0 ? (
        <div>No candidates found.</div>
      ) : (
        <table className="table table-bordered table-striped table-hover">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Skills</th>
              <th>Experience (months)</th>
              <th>Resume</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {candidates.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
                <td>{c.skills}</td>
                <td>{c.experienceInMonths}</td>
                <td>
                  {c.resumeUrl ? (
                    <a
                      href={c.resumeUrl}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View
                    </a>
                  ) : (
                    "-"
                  )}
                </td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(c.id)}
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
