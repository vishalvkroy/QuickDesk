import React from 'react';
import SimpleHeader from '../components/Layout/SimpleHeader';
import SimpleFooter from '../components/Layout/SimpleFooter';

const TermsOfService = () => {
  return (
    <div className="terms-of-service-page">
      <SimpleHeader />
      <main>
        <section className="terms-hero">
          <div className="container">
            <h1>Terms of Service</h1>
            <p>Last updated: January 2024</p>
          </div>
        </section>
        <section className="terms-content">
          <div className="container">
            <div className="terms-content-inner">
              <h2>Service Level Agreement (SLA)</h2>
              <p>We guarantee 99.9% uptime for our services. If we fail to meet this commitment, you may be eligible for service credits.</p>
              
              <h2>Acceptable Use</h2>
              <p>You agree to use QuickDesk AI only for lawful purposes and in accordance with our guidelines.</p>
              
              <h2>Data Ownership</h2>
              <p>You retain full ownership of your data. We do not claim any rights to your content or customer information.</p>
              
              <h2>Cancellation Policy</h2>
              <p>You may cancel your subscription at any time with immediate effect. No cancellation fees apply.</p>
              <ul>
                <li>Free plan: Cancel anytime</li>
                <li>Paid plans: Cancel before your next billing cycle</li>
                <li>Enterprise: 30-day notice required</li>
              </ul>
              
              <h2>Limitation of Liability</h2>
              <p>Our liability is limited to the amount paid for our services in the preceding 12 months.</p>
              
              <h2>Contact Information</h2>
              <p>For questions about these terms, contact us at legal@quickdesk.ai</p>
            </div>
          </div>
        </section>
      </main>
      <SimpleFooter />
    </div>
  );
};

export default TermsOfService;
