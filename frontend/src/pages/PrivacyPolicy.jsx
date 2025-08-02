import React from 'react';
import SimpleHeader from '../components/Layout/SimpleHeader';
import SimpleFooter from '../components/Layout/SimpleFooter';

const PrivacyPolicy = () => {
  return (
    <div className="privacy-policy-page">
      <SimpleHeader />
      <main>
        <section className="privacy-hero">
          <div className="container">
            <h1>Privacy Policy</h1>
            <p>Last updated: January 2024</p>
          </div>
        </section>
        <section className="privacy-content">
          <div className="container">
            <div className="policy-content">
              <h2>Data Protection</h2>
              <p>We never sell your data. Your privacy is our top priority, and we are committed to protecting your personal information.</p>
              
              <h2>GDPR & CCPA Compliance</h2>
              <p>QuickDesk AI is fully compliant with GDPR (General Data Protection Regulation) and CCPA (California Consumer Privacy Act) requirements.</p>
              
              <h2>Data Collection</h2>
              <p>We collect only the necessary information to provide our services, including:</p>
              <ul>
                <li>Account information (name, email)</li>
                <li>Usage data for improving our AI models</li>
                <li>Support interactions for quality assurance</li>
              </ul>
              
              <h2>Data Security</h2>
              <p>All data is encrypted in transit and at rest using industry-standard security measures.</p>
              
              <h2>Your Rights</h2>
              <p>You have the right to access, modify, or delete your personal data at any time. Contact us at privacy@quickdesk.ai for assistance.</p>
            </div>
          </div>
        </section>
      </main>
      <SimpleFooter />
    </div>
  );
};

export default PrivacyPolicy;
