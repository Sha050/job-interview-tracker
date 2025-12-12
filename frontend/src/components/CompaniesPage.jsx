import React, { useEffect, useState } from "react";
import axios from "axios";

export default function CompaniesPage() {
  const [companies, setCompanies] = useState([]);
  const [formData, setFormData] = useState({
    name: "",
    industry: "",
    location: "",
    website: "",
    contactEmail: "",
    contactPhone: "",
    description: "",
  });

  const [loading, setLoading] = useState(true);

  const loadCompanies = () => {
    setLoading(true);
    axios
      .get("http://localhost:8080/api/companies")
      .then((res) => {
        setCompanies(res.data || []);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching companies:", err);
        setCompanies([]);
        setLoading(false);
      });
  };

  useEffect(() => {
    loadCompanies();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddCompany = (e) => {
    e.preventDefault();
    axios
      .post("http://localhost:8080/api/companies", formData)
      .then(() => {
        setFormData({
          name: "",
          industry: "",
          location: "",
          website: "",
          contactEmail: "",
          contactPhone: "",
          description: "",
        });
        loadCompanies();
      })
      .catch((err) => {
        console.error("Error adding company:", err);
        alert("Failed to add company.");
      });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Delete this company?")) return;
    axios
      .delete(`http://localhost:8080/api/companies/${id}`)
      .then(() => {
        setCompanies((prev) => prev.filter((c) => c.companyId !== id));
      })
      .catch((err) => {
        console.error("Error deleting company:", err);
        alert("Failed to delete company.");
      });
  };

  return (
    <div>
      <h2 className="mb-4 text-center">Companies</h2>

      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title mb-3">Add Company</h5>
          <form onSubmit={handleAddCompany} className="row g-3">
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
              <label className="form-label">Industry</label>
              <input
                name="industry"
                value={formData.industry}
                onChange={handleChange}
                className="form-control"
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Location</label>
              <input
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="form-control"
              />
            </div>

            <div className="col-md-4">
              <label className="form-label">Website</label>
              <input
                name="website"
                value={formData.website}
                onChange={handleChange}
                className="form-control"
                placeholder="https://..."
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Contact Email</label>
              <input
                name="contactEmail"
                type="email"
                value={formData.contactEmail}
                onChange={handleChange}
                className="form-control"
              />
            </div>
            <div className="col-md-4">
              <label className="form-label">Contact Phone</label>
              <input
                name="contactPhone"
                value={formData.contactPhone}
                onChange={handleChange}
                className="form-control"
              />
            </div>

            <div className="col-12">
              <label className="form-label">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                className="form-control"
                rows="2"
              ></textarea>
            </div>

            <div className="col-12">
              <button className="btn btn-primary" type="submit">
                Add Company
              </button>
            </div>
          </form>
        </div>
      </div>

      {loading ? (
        <div>Loading companies...</div>
      ) : companies.length === 0 ? (
        <div>No companies found.</div>
      ) : (
        <table className="table table-bordered table-striped table-hover">
          <thead className="table-light">
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Industry</th>
              <th>Location</th>
              <th>Website</th>
              <th>Contact</th>
              <th>Description</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {companies.map((c) => (
              <tr key={c.companyId}>
                <td>{c.companyId}</td>
                <td>{c.name}</td>
                <td>{c.industry}</td>
                <td>{c.location}</td>
                <td>
                  {c.website ? (
                    <a href={c.website} target="_blank" rel="noreferrer">
                      Link
                    </a>
                  ) : (
                    "-"
                  )}
                </td>
                <td>
                  <div>{c.contactEmail}</div>
                  <div>{c.contactPhone}</div>
                </td>
                <td>{c.description}</td>
                <td>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDelete(c.companyId)}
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
