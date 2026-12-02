
import React, { useState } from "react";
import { Link } from "react-router-dom";

import {
  Sprout,
  Search,
  ArrowLeftRight,
  CheckCircle,
  Clock,
  ExternalLink,
  Wallet,
  Activity
} from "lucide-react";

function Transactions() {
  const [transactions] = useState([
    {
      id: "TXN-2026-001",
      farmer: "Ramesh Kumar",
      scheme: "PM-KISAN Support",
      amount: 6000,
      date: "2026-11-15",
      status: "Confirmed",
      hash: "0x8a72f1c9...4d21"
    },
    {
      id: "TXN-2026-002",
      farmer: "Suresh Gowda",
      scheme: "Crop Insurance Scheme",
      amount: 10000,
      date: "2026-11-17",
      status: "Pending",
      hash: "0xb319c2a7...8f32"
    },
    {
      id: "TXN-2026-003",
      farmer: "Lakshmi Devi",
      scheme: "Organic Farming Support",
      amount: 5000,
      date: "2026-11-19",
      status: "Confirmed",
      hash: "0xc621d8b4...7a19"
    },
    {
      id: "TXN-2026-004",
      farmer: "Manjunath Rao",
      scheme: "PM-KISAN Support",
      amount: 6000,
      date: "2026-11-20",
      status: "Confirmed",
      hash: "0xe731a9c5...2b61"
    }
  ]);

  const [search, setSearch] = useState("");

  const filteredTransactions = transactions.filter((transaction) =>
    `${transaction.id} ${transaction.farmer} ${transaction.scheme} ${transaction.status}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const confirmedTransactions = transactions.filter(
    (transaction) => transaction.status === "Confirmed"
  );

  const pendingTransactions = transactions.filter(
    (transaction) => transaction.status === "Pending"
  );

  const totalAmount = confirmedTransactions.reduce(
    (total, transaction) => total + transaction.amount,
    0
  );

  const formatAmount = (amount) =>
    Number(amount).toLocaleString("en-IN");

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
          <Link to="/farmers">Farmers</Link>
          <Link to="/schemes">Schemes</Link>
          <Link to="/distribution">Fund Distribution</Link>
          <Link className="active" to="/transactions">
            Transactions
          </Link>
        </nav>

        <div className="admin-profile">
          <div className="admin-avatar">A</div>
          <div>
            <strong>Administrator</strong>
            <span>Government Admin</span>
          </div>
        </div>
      </header>

      <main className="dashboard transactions-page">

        {/* PAGE HEADING */}
        <div className="page-heading">
          <div>
            <h1>Transaction History</h1>
            <p>Monitor welfare fund transactions and payment records.</p>
          </div>
        </div>

        {/* STATISTICS */}
        <section className="stats-grid">

          <div className="stat-card">
            <div className="stat-card-info">
              <p>Total Transactions</p>
              <h2>{transactions.length}</h2>
              <span>Recorded transactions</span>
            </div>

            <div className="stat-icon green">
              <ArrowLeftRight />
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-card-info">
              <p>Confirmed Transactions</p>
              <h2>{confirmedTransactions.length}</h2>
              <span>Successfully recorded</span>
            </div>

            <div className="stat-icon green">
              <CheckCircle />
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-card-info">
              <p>Pending Transactions</p>
              <h2>{pendingTransactions.length}</h2>
              <span>Awaiting confirmation</span>
            </div>

            <div className="stat-icon yellow">
              <Clock />
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-card-info">
              <p>Confirmed Fund Amount</p>
              <h2>₹{(totalAmount / 100000).toFixed(2)}L</h2>
              <span>Successful transaction value</span>
            </div>

            <div className="stat-icon blue">
              <Wallet />
            </div>
          </div>

        </section>

        {/* TRANSACTION TABLE */}
        <section className="panel transactions-table-panel">

          <div className="panel-heading">
            <div>
              <h2>All Transactions</h2>
              <p>View transaction history and confirmation details.</p>
            </div>

            <div className="farmer-search">
              <Search size={18} />

              <input
                type="text"
                placeholder="Search transactions..."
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
                  <th>Farmer</th>
                  <th>Scheme</th>
                  <th>Amount</th>
                  <th>Date</th>
                  <th>Blockchain Hash</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {filteredTransactions.length > 0 ? (
                  filteredTransactions.map((transaction) => (
                    <tr key={transaction.id}>

                      <td>
                        <strong>{transaction.id}</strong>
                      </td>

                      <td>{transaction.farmer}</td>

                      <td>{transaction.scheme}</td>

                      <td>
                        <strong>
                          ₹{formatAmount(transaction.amount)}
                        </strong>
                      </td>

                      <td>{transaction.date}</td>

                      <td>
                        <span className="transaction-hash">
                          {transaction.hash}
                        </span>
                      </td>

                      <td>
                        <span
                          className={
                            transaction.status === "Confirmed"
                              ? "status verified"
                              : "status pending"
                          }
                        >
                          {transaction.status === "Confirmed" ? (
                            <CheckCircle size={14} />
                          ) : (
                            <Clock size={14} />
                          )}

                          {transaction.status}
                        </span>
                      </td>

                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="empty-message">
                      No transactions found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

        </section>

        {/* BLOCKCHAIN INFORMATION */}
        <section className="panel blockchain-info-panel">

          <div className="blockchain-info-icon">
            <Activity size={28} />
          </div>

          <div className="blockchain-info-content">
            <h3>Blockchain Transaction Monitoring</h3>

            <p>
              Blockchain records can provide a transparent and
              tamper-resistant history of farmer welfare fund transfers.
            </p>

            <div className="blockchain-features">
              <span>
                <CheckCircle size={15} />
                Transaction Tracking
              </span>

              <span>
                <CheckCircle size={15} />
                Transparent Records
              </span>

              <span>
                <CheckCircle size={15} />
                Secure Verification
              </span>
            </div>
          </div>

        </section>

        <p className="disclaimer">
          Sample transaction records · Blockchain explorer integration not yet configured
        </p>

      </main>
    </>
  );
}

export default Transactions;
