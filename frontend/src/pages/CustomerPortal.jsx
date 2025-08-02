import React from 'react';
import './CustomerPortal.css';

function CustomerPortal() {
  return (
    <div className="customer-portal-container">
      <div className="customer-portal-header">
        <h1>Customer Portal</h1>
        <p>Welcome to your support dashboard</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Total Tickets</h3>
          <p>0</p>
        </div>
        <div className="stat-card">
          <h3>Open Tickets</h3>
          <p>0</p>
        </div>
        <div className="stat-card">
          <h3>Resolved Tickets</h3>
          <p>0</p>
        </div>
      </div>

      <div className="actions">
        <button className="btn btn-primary">
          Create New Ticket
        </button>
        <button className="btn btn-secondary">
          View All Tickets
        </button>
      </div>

      <div className="recent-tickets">
        <h2>Recent Tickets</h2>
        <p>No recent tickets found. Create your first ticket above!</p>
      </div>
    </div>
  );
}

export default CustomerPortal;

