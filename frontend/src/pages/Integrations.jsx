import React from 'react';

const Integrations = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Integrations</h1>
        <p>Connect NeuroDesk with your favorite tools</p>
      </div>
      
      <div className="page-content">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="neurodesk-card">
            <h3>CRM Integrations</h3>
            <p>Connect with Salesforce, HubSpot, and more</p>
          </div>
          
          <div className="neurodesk-card">
            <h3>Communication</h3>
            <p>WhatsApp, Slack, Microsoft Teams</p>
          </div>
          
          <div className="neurodesk-card">
            <h3>E-commerce</h3>
            <p>Shopify, WooCommerce, Magento</p>
          </div>
          
          <div className="neurodesk-card">
            <h3>Analytics</h3>
            <p>Google Analytics, Mixpanel, Amplitude</p>
          </div>
          
          <div className="neurodesk-card">
            <h3>Development</h3>
            <p>GitHub, Jira, Linear</p>
          </div>
          
          <div className="neurodesk-card">
            <h3>Custom API</h3>
            <p>Build your own integrations</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Integrations;
