import { Link } from 'react-router-dom';
import { FiZap, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const SimpleFooter = () => {
  return (
    <footer className="simple-footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <div className="footer-logo">
              <div className="logo-icon">
                <FiZap />
              </div>
              <span className="logo-text">QuickDesk</span>
              <span className="logo-badge">AI</span>
            </div>
            <p className="footer-description">
              AI-powered customer support platform that helps businesses provide exceptional service.
            </p>
          </div>
          
          <div className="footer-links">
            <div className="footer-section">
              <h4>Product</h4>
              <Link to="/pricing">Pricing</Link>
              <Link to="/demo">Demo</Link>
              <Link to="/#features">Features</Link>
            </div>
            
            <div className="footer-section">
              <h4>Support</h4>
              <Link to="/help">Help Center</Link>
              <Link to="/blog">Blog</Link>
              <a href="mailto:support@quickdesk.ai">Contact</a>
            </div>
            
            <div className="footer-section">
              <h4>Legal</h4>
              <Link to="/privacy">Privacy Policy</Link>
              <Link to="/terms">Terms of Service</Link>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 QuickDesk AI. All rights reserved.</p>
          <div className="footer-contact">
            <FiMail size={16} />
            <span>support@quickdesk.ai</span>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .simple-footer {
          background: #1f2937;
          color: #e5e7eb;
          padding: 3rem 0 1.5rem;
        }
        
        .footer-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
        }
        
        .footer-content {
          display: grid;
          grid-template-columns: 1fr 2fr;
          gap: 3rem;
          margin-bottom: 2rem;
        }
        
        .footer-brand {
          max-width: 350px;
        }
        
        .footer-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 1rem;
        }
        
        .logo-icon {
          width: 32px;
          height: 32px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
        }
        
        .logo-text {
          font-size: 1.5rem;
          font-weight: 700;
          color: white;
        }
        
        .logo-badge {
          background: linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%);
          color: white;
          padding: 2px 8px;
          border-radius: 12px;
          font-size: 0.75rem;
          font-weight: 600;
        }
        
        .footer-description {
          color: #9ca3af;
          line-height: 1.6;
          margin: 0;
        }
        
        .footer-links {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 2rem;
        }
        
        .footer-section h4 {
          color: white;
          font-weight: 600;
          margin: 0 0 1rem;
          font-size: 1rem;
        }
        
        .footer-section a {
          display: block;
          color: #9ca3af;
          text-decoration: none;
          margin-bottom: 0.5rem;
          transition: color 0.2s ease;
        }
        
        .footer-section a:hover {
          color: #667eea;
        }
        
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 2rem;
          border-top: 1px solid #374151;
        }
        
        .footer-bottom p {
          margin: 0;
          color: #9ca3af;
          font-size: 0.875rem;
        }
        
        .footer-contact {
          display: flex;
          align-items: center;
          gap: 8px;
          color: #9ca3af;
          font-size: 0.875rem;
        }
        
        @media (max-width: 768px) {
          .footer-container {
            padding: 0 16px;
          }
          
          .footer-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          
          .footer-links {
            grid-template-columns: repeat(2, 1fr);
            gap: 1.5rem;
          }
          
          .footer-bottom {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }
        }
        
        @media (max-width: 480px) {
          .footer-links {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </footer>
  );
};

export default SimpleFooter;
