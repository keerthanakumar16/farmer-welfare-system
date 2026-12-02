
import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  Users,
  Search,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  Sprout
} from "lucide-react";

function Farmers() {
  const [farmers, setFarmers] = useState([
    {
      id: 1,
      name: "Ramesh Kumar",
      location: "Mandya, Karnataka",
      phone: "9876543210",
      crop: "Sugarcane",
      status: "Verified"
    },
    {
      id: 2,
      name: "Suresh Gowda",
      location: "Mysuru, Karnataka",
      phone: "9876543211",
      crop: "Rice",
      status: "Pending"
    },
    {
      id: 3,
      name: "Lakshmi Devi",
      location: "Hassan, Karnataka",
      phone: "9876543212",
      crop: "Ragi",
      status: "Verified"
    }
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    phone: "",
    crop: "",
    status: "Pending"
  });

  const filteredFarmers = farmers.filter((farmer) =>
    `${farmer.name} ${farmer.location} ${farmer.phone} ${farmer.crop}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const verifiedCount = farmers.filter(
    (farmer) => farmer.status === "Verified"
  ).length;

  const pendingCount = farmers.filter(
    (farmer) => farmer.status === "Pending"
  ).length;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      setFarmers(
        farmers.map((farmer) =>
          farmer.id === editId
            ? { ...formData, id: editId }
            : farmer
        )
      );
    } else {
      const newFarmer = {
        ...formData,
        id: Date.now()
      };

      setFarmers([...farmers, newFarmer]);
    }

    setFormData({
      name: "",
      location: "",
      phone: "",
      crop: "",
      status: "Pending"
    });

    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (farmer) => {
    setFormData({
      name: farmer.name,
      location: farmer.location,
      phone: farmer.phone,
      crop: farmer.crop,
      status: farmer.status
    });

    setEditId(farmer.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this farmer?")) {
      setFarmers(farmers.filter((farmer) => farmer.id !== id));
    }
  };

  const openAddForm = () => {
    setFormData({
      name: "",
      location: "",
      phone: "",
      crop: "",
      status: "Pending"
    });

    setEditId(null);
    setShowForm(true);
  };

  return (
    <>
      {/* NAVIGATION BAR */}
      <header className="top-navbar">
        <div className="brand">
          <div className="brand-logo">
            <Sprout size={27} />
          </div>

          <div>
            <h2>Farmer Welfare</h2>
            <span>BLOCKCHAIN MANAGEMENT SYSTEM</span>
          </div>
        </div>

        <nav className="nav-links">
          <Link to="/">Dashboard</Link>
          <Link className="active" to="/farmers">Farmers</Link>
          <a href="#">Schemes</a>
          <Link to="/distribution">Fund Distribution</Link>
          <a href="#">Transactions</a>
        </nav>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <span>Government Admin</span>
          </div>
        </div>
      </header>

      {/* FARMERS PAGE */}
      <main className="dashboard farmers-page">

        <div className="page-heading">
          <div>
            <h1>Farmers Management</h1>
            <p>Manage farmer registrations and verification details.</p>
          </div>

          <button className="primary-btn" onClick={openAddForm}>
            <Plus size={18} />
            Add Farmer
          </button>
        </div>

        {/* STATISTICS */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-card-info">
              <p>Total Farmers</p>
              <h2>{farmers.length}</h2>
              <span>Registered farmers</span>
            </div>
            <div className="stat-icon green">
              <Users />
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-card-info">
              <p>Verified Farmers</p>
              <h2>{verifiedCount}</h2>
              <span>Successfully verified</span>
            </div>
            <div className="stat-icon green">
              <CheckCircle />
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-card-info">
              <p>Pending Verification</p>
              <h2>{pendingCount}</h2>
              <span>Awaiting verification</span>
            </div>
            <div className="stat-icon yellow">
              <Clock />
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-card-info">
              <p>Search Results</p>
              <h2>{filteredFarmers.length}</h2>
              <span>Matching records</span>
            </div>
            <div className="stat-icon blue">
              <Search />
            </div>
          </div>

        </section>

        {/* FARMER TABLE */}
        <section className="panel farmers-table-panel">

          <div className="panel-heading">
            <div>
              <h2>Registered Farmers</h2>
              <p>View and manage farmer information</p>
            </div>

            <div className="farmer-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search farmers..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="farmers-table-wrapper">
            <table className="farmers-table">
              <thead>
                <tr>
                  <th>Farmer ID</th>
                  <th>Farmer Name</th>
                  <th>Location</th>
                  <th>Phone Number</th>
                  <th>Crop</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredFarmers.length > 0 ? (
                  filteredFarmers.map((farmer) => (
                    <tr key={farmer.id}>
                      <td>FRM-{farmer.id.toString().slice(-4)}</td>

                      <td>
                        <strong>{farmer.name}</strong>
                      </td>

                      <td>{farmer.location}</td>
                      <td>{farmer.phone}</td>
                      <td>{farmer.crop}</td>

                      <td>
                        <span
                          className={
                            farmer.status === "Verified"
                              ? "status verified"
                              : "status pending"
                          }
                        >
                          {farmer.status === "Verified" ? (
                            <CheckCircle size={14} />
                          ) : (
                            <Clock size={14} />
                          )}
                          {farmer.status}
                        </span>
                      </td>

                      <td>
                        <div className="farmer-actions">
                          <button
                            className="edit-btn"
                            title="Edit Farmer"
                            onClick={() => handleEdit(farmer)}
                          >
                            <Edit size={17} />
                          </button>

                          <button
                            className="delete-btn"
                            title="Delete Farmer"
                            onClick={() => handleDelete(farmer.id)}
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="empty-message">
                      No farmers found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </section>

        {/* ADD / EDIT FORM */}
        {showForm && (
          <div className="farmer-modal-overlay">
            <div className="farmer-modal">

              <div className="farmer-modal-heading">
                <div>
                  <h2>{editId ? "Edit Farmer" : "Add New Farmer"}</h2>
                  <p>Enter the farmer's details below.</p>
                </div>

                <button
                  className="modal-close"
                  onClick={() => setShowForm(false)}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit}>

                <label>Farmer Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter farmer name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <label>Location</label>
                <input
                  type="text"
                  name="location"
                  placeholder="Enter village and district"
                  value={formData.location}
                  onChange={handleChange}
                  required
                />

                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={handleChange}
                  pattern="[0-9]{10}"
                  title="Enter a 10-digit phone number"
                  required
                />

                <label>Crop Type</label>
                <input
                  type="text"
                  name="crop"
                  placeholder="Enter crop type"
                  value={formData.crop}
                  onChange={handleChange}
                  required
                />

                <label>Verification Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="Verified">Verified</option>
                </select>

                <div className="farmer-form-actions">
                  <button
                    type="button"
                    className="cancel-btn"
                    onClick={() => setShowForm(false)}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="primary-btn">
                    {editId ? "Update Farmer" : "Save Farmer"}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

        <p className="disclaimer">
          Demo farmer records · Database and blockchain connection not yet configured
        </p>

      </main>
    </>
  );
}

export default Farmers;
