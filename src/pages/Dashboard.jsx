import { Link } from "react-router-dom";
import React from "react";

import {
  Users,
  Wallet,
  Sprout,
  ShieldCheck,
  ArrowUpRight,
  ArrowDownRight
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  Tooltip
} from "recharts";

import StatCard from "../components/StatCard";

const data = [
  { month: "Jan", funds: 30000 },
  { month: "Feb", funds: 45000 },
  { month: "Mar", funds: 38000 },
  { month: "Apr", funds: 65000 },
  { month: "May", funds: 55000 },
  { month: "Jun", funds: 85000 },
  { month: "Jul", funds: 75000 }
];

function Dashboard() {
  return (
    <>
      {/* TOP NAVIGATION */}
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
  <Link className="active" to="/">Dashboard</Link>
  <Link to="/farmers">Farmers</Link>
  <a href="#">Schemes</a>
  <Link to="/distribution">Fund Distribution</Link>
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

      {/* DASHBOARD CONTENT */}
      <main className="dashboard">

{/* AGRICULTURE WELCOME BANNER */}
<section className="hero-banner">
  <div className="hero-content">
    <span className="hero-tag">
      🌱 SMART AGRICULTURE • BLOCKCHAIN TECHNOLOGY
    </span>

    <h1>
      Empowering Farmers,
      <br />
      <span>Securing Their Future.</span>
    </h1>

    <p>
      Transparent welfare fund distribution powered by
      secure blockchain technology.
    </p>

    <div className="hero-buttons">
      <button className="hero-primary">
        Explore Dashboard →
      </button>

      <span className="hero-secure">
        <ShieldCheck size={17} />
        Secure & Transparent
      </span>
    </div>
  </div>

  <div className="hero-decoration">
    <Sprout size={105} strokeWidth={1} />
  </div>
</section>


        <div className="page-heading">
          <div>
            <h1>Dashboard Overview</h1>
            <p>
              Monitor farmer welfare and blockchain fund activities.
            </p>
          </div>

          <button className="primary-btn">
            + Generate Report
          </button>
        </div>

        {/* STATISTICS */}
        <section className="stats-grid">

          <StatCard
            title="Total Registered Farmers"
            value="2,450"
            change="↑ 12.5% this month"
            icon={<Users />}
            color="green"
          />

          <StatCard
            title="Total Welfare Funds"
            value="₹48.5L"
            change="↑ 8.2% this month"
            icon={<Wallet />}
            color="yellow"
          />

          <StatCard
            title="Active Schemes"
            value="18"
            change="4 new schemes"
            icon={<Sprout />}
            color="blue"
          />

          <StatCard
            title="Verified Farmers"
            value="1,980"
            change="↑ 15.3% this month"
            icon={<ShieldCheck />}
            color="purple"
          />

        </section>

        {/* CHART AND DISTRIBUTION */}
        <section className="dashboard-grid">

          <div className="panel chart-panel">

            <div className="panel-heading">
              <div>
                <h3>Fund Distribution Analytics</h3>
                <p>Monthly welfare fund allocation</p>
              </div>

              <span className="period">Last 7 Months</span>
            </div>

            <div className="chart">

              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>

                  <defs>
                    <linearGradient
                      id="fundGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#a5e66d"
                        stopOpacity={0.4}
                      />

                      <stop
                        offset="100%"
                        stopColor="#a5e66d"
                        stopOpacity={0}
                      />
                    </linearGradient>
                  </defs>

                  <XAxis
                    dataKey="month"
                    stroke="#a9c4b1"
                  />

                  <Tooltip
                    contentStyle={{
                      background: "#12351f",
                      border: "1px solid #426b4a",
                      color: "#ffffff"
                    }}
                  />

                  <Area
                    type="monotone"
                    dataKey="funds"
                    stroke="#a5e66d"
                    strokeWidth={3}
                    fill="url(#fundGradient)"
                  />

                </AreaChart>
              </ResponsiveContainer>

            </div>
          </div>

          {/* DISTRIBUTION STATUS */}
          <div className="panel distribution-panel">

            <h3>Distribution Status</h3>
            <p>Current fund allocation overview</p>

            <div className="distribution-number">
              ₹48.5 L
            </div>

            <div className="progress-row">
              <span>Allocated Funds</span>
              <strong>72%</strong>
            </div>

            <div className="progress">
              <div style={{ width: "72%" }}></div>
            </div>

            <div className="progress-row">
              <span>Remaining Funds</span>
              <strong>28%</strong>
            </div>

            <div className="progress">
              <div
                className="remaining"
                style={{ width: "28%" }}
              ></div>
            </div>

            <div className="blockchain-note">
              <ShieldCheck size={20} />
              <span>Blockchain monitored distribution</span>
            </div>

          </div>

        </section>

        {/* RECENT TRANSACTIONS */}
        <section className="panel transactions-panel">

          <div className="panel-heading">
            <div>
              <h3>Recent Transactions</h3>
              <p>Latest welfare fund activities</p>
            </div>

            <button className="view-btn">
              View All
            </button>
          </div>

          <div className="transaction">

            <div className="transaction-icon">
              <ArrowUpRight />
            </div>

            <div className="transaction-info">
              <strong>Farmer Welfare Payment</strong>
              <small>Transaction #TX10245</small>
            </div>

            <strong className="amount">+ ₹15,000</strong>

            <span className="status">Completed</span>

          </div>

          <div className="transaction">

            <div className="transaction-icon">
              <ArrowDownRight />
            </div>

            <div className="transaction-info">
              <strong>Government Fund Deposit</strong>
              <small>Transaction #TX10244</small>
            </div>

            <strong className="amount">+ ₹5,00,000</strong>

            <span className="status">Completed</span>

          </div>

          <div className="transaction">

            <div className="transaction-icon">
              <ArrowUpRight />
            </div>

            <div className="transaction-info">
              <strong>Crop Support Scheme</strong>
              <small>Transaction #TX10243</small>
            </div>

            <strong className="amount">+ ₹12,000</strong>

            <span className="status pending">Pending</span>

          </div>

        </section>

        <p className="disclaimer">
          Demo dashboard data · Blockchain connection not yet configured
        </p>

      </main>
    </>
  );
}

export default Dashboard;
