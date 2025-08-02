import React from 'react';

const Marketing = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Marketing</h1>
        <p>Manage your marketing campaigns and customer engagement</p>
      </div>
      
      <div className="page-content">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="neurodesk-card">
            <h3>Email Campaigns</h3>
            <p>Create and manage email marketing campaigns</p>
          </div>
          
          <div className="neurodesk-card">
            <h3>Customer Segments</h3>
            <p>Organize customers into targeted segments</p>
          </div>
          
          <div className="neurodesk-card">
            <h3>Analytics</h3>
            <p>Track campaign performance and ROI</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Marketing;
