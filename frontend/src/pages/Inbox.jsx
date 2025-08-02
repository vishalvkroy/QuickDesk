import React from 'react';

const Inbox = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Inbox</h1>
        <p>Manage all customer conversations in one place</p>
      </div>
      
      <div className="page-content">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1">
            <div className="neurodesk-card">
              <h3>Conversations</h3>
              <p>Active customer conversations</p>
            </div>
          </div>
          
          <div className="lg:col-span-2">
            <div className="neurodesk-card">
              <h3>Chat Interface</h3>
              <p>Real-time customer support interface</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Inbox;
