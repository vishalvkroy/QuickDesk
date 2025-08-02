import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiPlay, 
  FiArrowLeft, 
  FiUsers, 
  FiMessageSquare, 
  FiTrendingUp,
  FiZap,
  FiArrowRight
} from 'react-icons/fi';
import Navbar from '../components/Navigation/Navbar';
import './DemoPage.css';

const DemoPage = () => {
  const [activeDemo, setActiveDemo] = useState('overview');

  const demoSections = [
    {
      id: 'overview',
      title: 'Platform Overview',
      description: 'See how QuickDesk transforms customer support',
      duration: '2:30',
      thumbnail: '/api/placeholder/400/225'
    },
    {
      id: 'ticketing',
      title: 'Smart Ticketing System',
      description: 'AI-powered ticket routing and management',
      duration: '1:45',
      thumbnail: '/api/placeholder/400/225'
    },
    {
      id: 'analytics',
      title: 'Real-time Analytics',
      description: 'Comprehensive insights and reporting',
      duration: '2:15',
      thumbnail: '/api/placeholder/400/225'
    },
    {
      id: 'collaboration',
      title: 'Team Collaboration',
      description: 'Seamless workflow management',
      duration: '1:30',
      thumbnail: '/api/placeholder/400/225'
    }
  ];

  const features = [
    {
      icon: FiZap,
      title: 'AI-Powered Automation',
      description: 'Intelligent ticket routing reduces response time by 70%'
    },
    {
      icon: FiMessageSquare,
      title: 'Unified Inbox',
      description: 'Manage all channels from a single dashboard'
    },
    {
      icon: FiTrendingUp,
      title: 'Advanced Analytics',
      description: 'Track performance and customer satisfaction'
    },
    {
      icon: FiUsers,
      title: 'Team Collaboration',
      description: 'Seamless workflows with internal notes'
    }
  ];

  return (
    <div className="demo-page">
      <Navbar />
      
      {/* Hero Section */}
      <section className="demo-hero">
        <div className="demo-hero-container">
          <motion.div 
            className="demo-hero-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <Link to="/" className="back-link">
              <FiArrowLeft />
              Back to Home
            </Link>
            
            <h1 className="demo-hero-title">
              See QuickDesk in Action
            </h1>
            <p className="demo-hero-subtitle">
              Watch how our AI-powered platform transforms customer support operations 
              for businesses of all sizes.
            </p>
            
            <div className="demo-stats">
              <div className="demo-stat">
                <span className="stat-number">70%</span>
                <span className="stat-label">Faster Response</span>
              </div>
              <div className="demo-stat">
                <span className="stat-number">95%</span>
                <span className="stat-label">Customer Satisfaction</span>
              </div>
              <div className="demo-stat">
                <span className="stat-number">24/7</span>
                <span className="stat-label">AI Support</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Demo Video Section */}
      <section className="demo-video-section">
        <div className="demo-container">
          <div className="demo-video-grid">
            {/* Main Video Player */}
            <motion.div 
              className="main-video-container"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="video-player">
                <div className="video-placeholder">
                  <div className="play-button">
                    <FiPlay size={48} />
                  </div>
                  <div className="video-overlay">
                    <h3>{demoSections.find(s => s.id === activeDemo)?.title}</h3>
                    <p>{demoSections.find(s => s.id === activeDemo)?.description}</p>
                  </div>
                </div>
              </div>
              
              <div className="video-controls">
                <h3>{demoSections.find(s => s.id === activeDemo)?.title}</h3>
                <p>{demoSections.find(s => s.id === activeDemo)?.description}</p>
                <div className="video-meta">
                  <span className="duration">
                    Duration: {demoSections.find(s => s.id === activeDemo)?.duration}
                  </span>
                </div>
              </div>
            </motion.div>

            {/* Demo Selection Sidebar */}
            <motion.div 
              className="demo-sidebar"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              <h3>Choose Demo</h3>
              <div className="demo-list">
                {demoSections.map((demo) => (
                  <div
                    key={demo.id}
                    className={`demo-item ${activeDemo === demo.id ? 'active' : ''}`}
                    onClick={() => setActiveDemo(demo.id)}
                  >
                    <div className="demo-thumbnail">
                      <div className="thumbnail-placeholder">
                        <FiPlay size={20} />
                      </div>
                    </div>
                    <div className="demo-info">
                      <h4>{demo.title}</h4>
                      <p>{demo.description}</p>
                      <span className="demo-duration">{demo.duration}</span>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Highlight */}
      <section className="demo-features">
        <div className="demo-container">
          <motion.div 
            className="demo-features-header"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <h2>Key Features Demonstrated</h2>
            <p>See how these powerful features work together</p>
          </motion.div>
          
          <div className="demo-features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="demo-feature-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
              >
                <div className="feature-icon">
                  <feature.icon size={24} />
                </div>
                <h3>{feature.title}</h3>
                <p>{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="demo-cta">
        <div className="demo-container">
          <motion.div 
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
          >
            <h2>Ready to Transform Your Support?</h2>
            <p>Start your free trial today and see the difference QuickDesk can make</p>
            
            <div className="cta-actions">
              <Link to="/" className="cta-button primary">
                Start Free Trial
                <FiArrowRight />
              </Link>
              <Link to="/pricing" className="cta-button secondary">
                View Pricing
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default DemoPage;
