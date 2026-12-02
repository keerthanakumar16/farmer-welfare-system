
import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  Sprout,
  Wallet,
  Search,
  Plus,
  Edit,
  Trash2,
  CheckCircle,
  Clock,
  IndianRupee,
  ArrowDownToLine
} from "lucide-react";

function FundDistribution() {
  const [distributions, setDistributions] = useState([
    {
      id: 1,
      farmer: "Ramesh Kumar",
      scheme: "PM-KISAN Support",
      amount: 6000,
      date: "2026-11-15",
      status: "Distributed"
    },
    {
      id: 2,
      farmer: "Suresh Gowda",
      scheme: "Crop Insurance Scheme",
      amount: 10000,
      date: "2026-11-17",
      status: "Pending"
    },
    {
      id: 3,
      farmer: "Lakshmi Devi",
      scheme: "Organic Farming Support",
      amount: 5000,
      date: "2026-11-19",
      status: "Distributed"
    }
  ]);

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);

  const emptyForm = {
    farmer: "",
    scheme: "",
    amount: "",
    date: "2026-11-21",
    status: "Pending"
  };

  const [formData, setFormData] = useState(emptyForm);

  const filteredDistributions = distributions.filter((item) =>
    `${item.farmer} ${item.scheme} ${item.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const totalDistributed = distributions
    .filter((item) => item.status === "Distributed")
    .reduce((total, item) => total + Number(item.amount), 0);

  const pendingAmount = distributions
    .filter((item) => item.status === "Pending")
    .reduce((total, item) => total + Number(item.amount), 0);

  const completedCount = distributions.filter(
    (item) => item.status === "Distributed"
  ).length;

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedItem = {
      ...formData,
      amount: Number(formData.amount)
    };

    if (editId) {
      setDistributions(
        distributions.map((item) =>
          item.id === editId
            ? { ...updatedItem, id: editId }
            : item
        )
      );
    } else {
      setDistributions([
        ...distributions,
        {
          ...updatedItem,
          id: Date.now()
        }
      ]);
    }

    setFormData(emptyForm);
    setEditId(null);
    setShowForm(false);
  };

  const handleEdit = (item) => {
    setFormData({
      farmer: item.farmer,
      scheme: item.scheme,
      amount: item.amount,
      date: item.date,
      status: item.status
    });

    setEditId(item.id);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this distribution record?")) {
      setDistributions(
        distributions.filter((item) => item.id !== id)
      );
    }
  };

  const openAddForm = () => {
    setFormData(emptyForm);
    setEditId(null);
    setShowForm(true);
  };

  const formatAmount = (amount) =>
    Number(amount).toLocaleString("en-IN");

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
          <Link to="/schemes">Schemes</Link>
          <Link className="active" to="/distribution">
            Fund Distribution
          </Link>
          <Link to="/transactions">Transactions</Link>
        </nav>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <span>Government Admin</span>
          </div>
        </div>
      </header>

      <main className="dashboard distribution-page">

        {/* PAGE HEADING */}
        <div className="page-heading">
          <div>
            <h1>Fund Distribution</h1>
            <p>Manage and monitor welfare fund allocations to farmers.</p>
          </div>

          <button className="primary-btn" onClick={openAddForm}>
            <Plus size={18} />
            Allocate Funds
          </button>
        </div>

        {/* STATISTICS */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-card-info">
              <p>Total Records</p>
              <h2>{distributions.length}</h2>
              <span>Fund allocation records</span>
            </div>
            <div className="stat-icon green">
              <Wallet />
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-card-info">
              <p>Total Distributed</p>
              <h2>₹{(totalDistributed / 100000).toFixed(2)}L</h2>
              <span>Successfully distributed</span>
            </div>
            <div className="stat-icon green">
              <CheckCircle />
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-card-info">
              <p>Pending Amount</p>
              <h2>₹{formatAmount(pendingAmount)}</h2>
              <span>Awaiting distribution</span>
            </div>
            <div className="stat-icon yellow">
              <Clock />
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-card-info">
              <p>Completed Transfers</p>
              <h2>{completedCount}</h2>
              <span>Successful allocations</span>
            </div>
            <div className="stat-icon blue">
              <ArrowDownToLine />
            </div>
          </div>

        </section>

        {/* DISTRIBUTION TABLE */}
        <section className="panel distribution-table-panel">

          <div className="panel-heading">
            <div>
              <h2>Distribution Records</h2>
              <p>Track farmer payments and allocation status.</p>
            </div>

            <div className="farmer-search">
              <Search size={18} />
              <input
                type="text"
                placeholder="Search records..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
          </div>

          <div className="farmers-table-wrapper">
            <table className="farmers-table">
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Farmer Name</th>
                  <th>Welfare Scheme</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredDistributions.length > 0 ? (
                  filteredDistributions.map((item) => (
                    <tr key={item.id}>
                      <td>FD-{item.id.toString().slice(-5)}</td>

                      <td>
                        <strong>{item.farmer}</strong>
                      </td>

                      <td>{item.scheme}</td>

                      <td>
                        <strong>₹{formatAmount(item.amount)}</strong>
                      </td>

                      <td>{item.date}</td>

                      <td>
                        <span
                          className={
                            item.status === "Distributed"
                              ? "status verified"
                              : "status pending"
                          }
                        >
                          {item.status === "Distributed" ? (
                            <CheckCircle size={14} />
                          ) : (
                            <Clock size={14} />
                          )}
                          {item.status}
                        </span>
                      </td>

                      <td>
                        <div className="farmer-actions">
                          <button
                            className="edit-btn"
                            title="Edit Record"
                            onClick={() => handleEdit(item)}
                          >
                            <Edit size={17} />
                          </button>

                          <button
                            className="delete-btn"
                            title="Delete Record"
                            onClick={() => handleDelete(item.id)}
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
                      No distribution records found.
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
                  <h2>
                    {editId ? "Edit Distribution" : "Allocate Funds"}
                  </h2>
                  <p>Enter the fund distribution details.</p>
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
                  name="farmer"
                  placeholder="Enter farmer name"
                  value={formData.farmer}
                  onChange={handleChange}
                  required
                />

                <label>Welfare Scheme</label>
                <input
                  type="text"
                  name="scheme"
                  placeholder="Enter scheme name"
                  value={formData.scheme}
                  onChange={handleChange}
                  required
                />

                <label>Fund Amount (₹)</label>
                <input
                  type="number"
                  name="amount"
                  min="1"
                  placeholder="Enter amount"
                  value={formData.amount}
                  onChange={handleChange}
                  required
                />

                <label>Distribution Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  required
                />

                <label>Distribution Status</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                >
                  <option value="Pending">Pending</option>
                  <option value="Distributed">Distributed</option>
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
                    {editId ? "Update Record" : "Save Allocation"}
                  </button>
                </div>

              </form>
            </div>
          </div>
        )}

        <p className="disclaimer">
          Demo distribution records · Actual fund transfers require blockchain integration
        </p>

      </main>
    </>
  );
}

export default FundDistribution;
