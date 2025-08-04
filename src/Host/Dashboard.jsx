import React from "react";
import { Link } from "react-router-dom";

export default function Dashboard() {
  // Mock data
  const totalVans = 5;
  const totalIncome = 3450;
  const averageRating = 4.6;

  return (
    <div className="dashboard">
      <h1>Host Dashboard</h1>
      <div className="stats-cards">
        <div className="card">
          <h3>Total Vans</h3>
          <p>{totalVans}</p>
        </div>
        <div className="card">
          <h3>Total Income</h3>
          <p>${totalIncome}</p>
        </div>
        <div className="card">
          <h3>Average Rating</h3>
          <p>{averageRating} ⭐</p>
        </div>
      </div>
      <nav className="quick-links">
        <Link to="income" className="link-button">View Income</Link>
        <Link to="review" className="link-button">View Reviews</Link>
        <Link to="vans" className="link-button">Manage Vans</Link>
      </nav>
    </div>
  );
}
