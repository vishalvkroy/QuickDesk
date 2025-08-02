import React from 'react';

const Reports = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Reports</h1>
        <p>Detailed analytics and performance reports</p>
      </div>
      
      <div className="page-content">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="neurodesk-card">
            <h3>Support Metrics</h3>
            <p>Track response times and resolution rates</p>
          </div>
          
          <div className="neurodesk-card">
            <h3>Customer Satisfaction</h3>
            <p>Monitor customer satisfaction scores</p>
          </div>
          
          <div className="neurodesk-card">
            <h3>Agent Performance</h3>
            <p>Analyze agent productivity and efficiency</p>
          </div>
          
          <div className="neurodesk-card">
            <h3>Business Intelligence</h3>
            <p>Strategic insights and trends</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
