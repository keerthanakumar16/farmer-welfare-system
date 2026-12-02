
import React from "react";

function StatCard({ title, value, change, icon, color }) {
  return (
    <div className="stat-card">

      <div className="stat-card-info">
        <p>{title}</p>
        <h2>{value}</h2>
        <span>{change}</span>
      </div>

      <div className={`stat-icon ${color}`}>
        {icon}
      </div>

    </div>
  );
}

export default StatCard;
