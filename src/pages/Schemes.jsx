
import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  Sprout,
  Search,
  Plus,
  Edit,
  Trash2,
  Wallet,
  CheckCircle,
  Clock
} from "lucide-react";

function Schemes() {
  const [schemes, setSchemes] = useState([
    {
      id: 1,
      name: "PM-KISAN Support",
      description: "Financial support for eligible farmer families.",
      amount: 6000,
      beneficiaries: 1200,
      status: "Active"
    },
    {
      id: 2,
      name: "Crop Insurance Scheme",
      description: "Insurance protection against crop losses.",
      amount: 250000,
      beneficiaries: 850,
      status: "Active"
    },
    {
      id: 3,
      name: "Organic Farming Support",
      description: "Financial assistance for organic farming.",
      amount: 100000,
      beneficiaries: 430,
      status: "Pending"
    }
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const emptyForm = {
    name: "",
    description: "",
    amount: "",
    beneficiaries: "",
    status: "Active"
  };

  const [formData, setFormData] = useState(emptyForm);

  const filteredSchemes = schemes.filter((scheme) =>
    `${scheme.name} ${scheme.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const activeCount = schemes.filter(
    (scheme) => scheme.status === "Active"
  ).length;

  const pendingCount = schemes.filter(
    (scheme) => scheme.status === "Pending"
  ).length;

  const totalFunds = schemes.reduce(
    (total, scheme) => total + Number(scheme.amount || 0),
    0
  );

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedScheme = {
      ...formData,
      amount: Number(formData.amount),
      beneficiaries: Number(formData.beneficiaries)
    };

    if (editId) {
      setSchemes(
        schemes.map((scheme) =>
          scheme.id === editId
            ? { ...updatedScheme, id: editId }
            : scheme
        )
      );
    } else {
      setSchemes([
        ...schemes,
        {
          ...updatedScheme,
          id: Date.now()
        }
      ]);
    }

    setFormData(emptyForm);
    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (scheme) => {
    setFormData({
      name: scheme.name,
      description: scheme.description,
      amount: scheme.amount,
      beneficiaries: scheme.beneficiaries,
      status: scheme.status
    });

    setEditId(scheme.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this scheme?")) {
      setSchemes(schemes.filter((scheme) => scheme.id !== id));
    }
  };

  const openAddForm = () => {
    setFormData(emptyForm);
    setEditId(null);
    setShowForm(true);
  };

  return (
    <>
      {/* NAVIGATION */}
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
          <Link to="/farmers">Farmers</Link>
          <Link className="active" to="/schemes">Schemes</Link>
          <a href="#">Fund Distribution</a>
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

      <main className="dashboard schemes-page">

        {/* PAGE HEADING */}
        <div className="page-heading">
          <div>
            <h1>Schemes Management</h1>
            <p>Create and manage farmer welfare schemes.</p>
          </div>

          <button className="primary-btn" onClick={openAddForm}>
            <Plus size={18} />
            Add Scheme
          </button>
        </div>

        {/* STATISTICS */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-card-info">
              <p>Total Schemes</p>
              <h2>{schemes.length}</h2>
              <span>Registered schemes</span>
            </div>
            <div className="stat-icon green">
              <Sprout />
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-card-info">
              <p>Active Schemes</p>
              <h2>{activeCount}</h2>
              <span>Currently running</span>
            </div>
            <div className="stat-icon green">
              <CheckCircle />
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-card-info">
              <p>Pending Schemes</p>
              <h2>{pendingCount}</h2>
              <span>Awaiting approval</span>
            </div>
            <div className="stat-icon yellow">
              <Clock />
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-card-info">
              <p>Total Scheme Funds</p>
              <h2>₹{(totalFunds / 100000).toFixed(2)}L</h2>
              <span>Combined scheme amounts</span>
            </div>
            <div className="stat-icon blue">
              <Wallet />
            </div>
          </div>

        </section>

        {/* SCHEME LIST */}
        <section className="panel schemes-panel">

          <div className="panel-heading">
            <div>
              <h2>Available Welfare Schemes</h2>
              <p>View and manage registered schemes.</p>
            </div>

            <div className="farmer-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search schemes..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="schemes-grid">
            {filteredSchemes.length > 0 ? (
              filteredSchemes.map((scheme) => (
                <div className="scheme-card" key={scheme.id}>

                  <div className="scheme-card-top">
                    <div className="scheme-icon">
                      <Sprout size={24} />
                    </div>

                    <span
                      className={
                        scheme.status === "Active"
                          ? "status verified"
                          : "status pending"
                      }
                    >
                      {scheme.status}
                    </span>
                  </div>

                  <h3>{scheme.name}</h3>
                  <p className="scheme-description">
                    {scheme.description}
                  </p>

                  <div className="scheme-details">
                    <div>
                      <span>Scheme Amount</span>
                      <strong>
                        ₹{Number(scheme.amount).toLocaleString("en-IN")}
                      </strong>
                    </div>

                    <div>
                      <span>Beneficiaries</span>
                      <strong>{scheme.beneficiaries}</strong>
                    </div>
                  </div>

                  <div className="scheme-actions">
                    <button
                      className="edit-btn"
                      onClick={() => handleEdit(scheme)}
                    >
                      <Edit size={16} />
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(scheme.id)}
                    >
                      <Trash2 size={16} />
                      Delete
                    </button>
                  </div>

                </div>
              ))
            ) : (
              <p className="empty-message">No schemes found.</p>
            )}
          </div>

        </section>

        {/* ADD / EDIT FORM */}
        {showForm && (
          <div className="farmer-modal-overlay">
            <div className="farmer-modal">

              <div className="farmer-modal-heading">
                <div>
                  <h2>{editId ? "Edit Scheme" : "Add New Scheme"}</h2>
                  <p>Enter the welfare scheme details.</p>
                </div>

                <button
                  className="modal-close"
                  onClick={() => setShowForm(false)}
                >
                  ×
                </button>
              </div>

              <form onSubmit={handleSubmit}>

                <label>Scheme Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter scheme name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />

                <label>Description</label>
                <input
                  type="text"
                  name="description"
                  placeholder="Enter scheme description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                />

                <label>Scheme Amount (₹)</label>
                <input
                  type="number"
                  name="amount"
                  min="1"
                  placeholder="Enter total amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />

                <label>Number of Beneficiaries</label>
                <input
                  type="number"
                  name="beneficiaries"
                  min="0"
                  placeholder="Enter beneficiary count"
                  value={formData.beneficiaries}
                  onChange={handleChange}
                  required
                />

                <label>Scheme Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Active">Active</option>
                  <option value="Pending">Pending</option>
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
                    {editId ? "Update Scheme" : "Save Scheme"}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

        <p className="disclaimer">
          Demo scheme records · Blockchain connection not yet configured
        </p>

      </main>
    </>
  );
}

export default Schemes;
