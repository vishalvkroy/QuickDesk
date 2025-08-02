import React from 'react';
import SimpleHeader from '../components/Layout/SimpleHeader';
import SimpleFooter from '../components/Layout/SimpleFooter';
import './HelpCenter.css';

const HelpCenter = () => {
  return (
    <div className="help-center-page">
      <SimpleHeader />
      <main>
        <section className="help-center-hero">
          <div className="container">
            <h1>Help Center</h1>
            <p>Find answers to your questions or reach out to our support team.</p>
            <input type="search" placeholder="Search for help..." className="search-input" />
          </div>
        </section>
        <section className="help-center-content">
          <div className="container">
            <div className="faq-list">
              <h2>Frequently Asked Questions</h2>
              <ul>
                <li>
                  <h3>How do I create a new ticket?</h3>
                  <p>Go to the tickets page and click on "New Ticket" to start the process.</p>
                </li>
                <li>
                  <h3>How can I track my ticket status?</h3>
                  <p>All your tickets are accessible in the "Tickets" section of your dashboard.</p>
                </li>
              </ul>
            </div>
          </div>
        </section>
      </main>
      <SimpleFooter />
    </div>
  );
};

export default HelpCenter;
