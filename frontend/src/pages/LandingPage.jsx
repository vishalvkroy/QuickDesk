import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiUsers, 
  FiArrowRight, 
  FiMessageSquare, 
  FiTrendingUp, 
  FiShield,
  FiZap,
  FiGlobe,
  FiHeadphones,
  FiStar,
  FiPlay,
  FiCheck,
  FiHome
} from 'react-icons/fi';
import Navbar from '../components/Navigation/Navbar';
import './LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();
  const [showUserTypeModal, setShowUserTypeModal] = useState(false);

  const handleGetStarted = () => {
    setShowUserTypeModal(true);
  };

  const handleUserTypeSelection = (userType) => {
    setShowUserTypeModal(false);
    if (userType === 'business') {
      navigate('/auth/business/signup');
    } else {
      navigate('/auth/customer/signup');
    }
  };

  return (
    <div className="landing-page">
      <Navbar />
      {/* Hero Section */}
      <section className="hero-section" id="hero">
        <div className="hero-container">
          <div className="hero-content">
            <h1 className="hero-title">
              Transform Your Customer Support with 
              <span className="gradient-text"> AI-Powered NeuroDesk</span>
            </h1>
            <p className="hero-subtitle">
              Streamline your customer service operations with intelligent ticket management, 
              real-time analytics, and seamless integrations. Trusted by thousands of businesses worldwide.
            </p>
            <div className="hero-actions">
              <button 
                className="cta-button primary"
                onClick={handleGetStarted}
              >
                Get Started Free
                <FiArrowRight className="cta-icon" />
              </button>
              <Link to="/demo" className="cta-button secondary">
                Watch Demo
              </Link>
            </div>
            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">50K+</span>
                <span className="stat-label">Active Users</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">99.9%</span>
                <span className="stat-label">Uptime</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">24/7</span>
                <span className="stat-label">Support</span>
              </div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="dashboard-preview">
              <div className="preview-header">
                <div className="preview-dots">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
              <div className="preview-content">
                <div className="preview-sidebar">
                  <div className="sidebar-item active">
                    <FiMessageSquare size={16} />
                    <span>Tickets</span>
                  </div>
                  <div className="sidebar-item">
                    <FiUsers size={16} />
                    <span>Customers</span>
                  </div>
                  <div className="sidebar-item">
                    <FiTrendingUp size={16} />
                    <span>Analytics</span>
                  </div>
                </div>
                <div className="preview-main">
                  <div className="preview-metrics">
                    <div className="metric-card">
                      <span className="metric-value">247</span>
                      <span className="metric-label">Total Tickets</span>
                    </div>
                    <div className="metric-card">
                      <span className="metric-value">86</span>
                      <span className="metric-label">Open</span>
                    </div>
                    <div className="metric-card">
                      <span className="metric-value">2.3m</span>
                      <span className="metric-label">Avg Response</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose NeuroDesk?</h2>
            <p>Powerful features designed to enhance your customer support experience</p>
          </div>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">
                <FiZap />
              </div>
              <h3>AI-Powered Automation</h3>
              <p>Intelligent ticket routing and automated responses reduce response time by 70%</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <FiTrendingUp />
              </div>
              <h3>Real-time Analytics</h3>
              <p>Comprehensive dashboards and insights to track performance and customer satisfaction</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <FiGlobe />
              </div>
              <h3>Multi-channel Support</h3>
              <p>Unified platform for email, chat, social media, and phone support</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <FiShield />
              </div>
              <h3>Enterprise Security</h3>
              <p>Bank-level security with SOC 2 compliance and data encryption</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <FiUsers />
              </div>
              <h3>Team Collaboration</h3>
              <p>Seamless team workflows with internal notes and assignment management</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">
                <FiHeadphones />
              </div>
              <h3>24/7 Support</h3>
              <p>Round-the-clock customer support with dedicated success managers</p>
            </div>
          </div>
        </div>
      </section>

      {/* User Type Selection Modal */}
      {showUserTypeModal && (
        <div className="modal-overlay" onClick={() => setShowUserTypeModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Choose Your Account Type</h3>
              <p>Select the option that best describes you</p>
            </div>
            <div className="user-type-options">
              <div 
                className="user-type-card"
                onClick={() => handleUserTypeSelection('business')}
              >
                <div className="user-type-icon">
                  <FiHome size={32} />
                </div>
                <h4>Business</h4>
                <p>I want to provide customer support for my business</p>
                <ul>
                  <li>Manage customer tickets</li>
                  <li>Team collaboration tools</li>
                  <li>Advanced analytics</li>
                  <li>Custom integrations</li>
                </ul>
                <div className="user-type-action">
                  <FiArrowRight size={20} />
                </div>
              </div>
              <div 
                className="user-type-card"
                onClick={() => handleUserTypeSelection('customer')}
              >
                <div className="user-type-icon">
                  <FiUsers size={32} />
                </div>
                <h4>Customer</h4>
                <p>I need support from a business</p>
                <ul>
                  <li>Submit support tickets</li>
                  <li>Track ticket status</li>
                  <li>View support history</li>
                  <li>Real-time updates</li>
                </ul>
                <div className="user-type-action">
                  <FiArrowRight size={20} />
                </div>
              </div>
            </div>
            <div className="modal-footer">
              <p>Already have an account? <Link to="/login">Sign in</Link></p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LandingPage;
