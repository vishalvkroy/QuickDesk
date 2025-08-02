import { Link } from 'react-router-dom';
import { FiArrowLeft, FiZap } from 'react-icons/fi';

const SimpleHeader = ({ title = "QuickDesk" }) => {
  return (
    <header className="simple-header">
      <div className="header-container">
        <Link to="/" className="header-logo">
          <div className="logo-icon">
            <FiZap />
          </div>
          <span className="logo-text">QuickDesk</span>
          <span className="logo-badge">AI</span>
        </Link>
        
        <Link to="/" className="back-link">
          <FiArrowLeft size={16} />
          Back to Home
        </Link>
      </div>
      
      <style jsx>{`
        .simple-header {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          padding: 1rem 0;
          position: relative;
          overflow: hidden;
        }
        
        .simple-header::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="50" cy="50" r="1" fill="%23ffffff" opacity="0.05"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>') repeat;
          opacity: 0.3;
        }
        
        .header-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
          position: relative;
          z-index: 1;
        }
        
        .header-logo {
          display: flex;
          align-items: center;
          gap: 8px;
          text-decoration: none;
          color: white;
        }
        
        .logo-icon {
          width: 32px;
          height: 32px;
          background: rgba(255, 255, 255, 0.2);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          backdrop-filter: blur(10px);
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
        
        .back-link {
          display: flex;
          align-items: center;
          gap: 8px;
          color: rgba(255, 255, 255, 0.9);
          text-decoration: none;
          padding: 8px 16px;
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          transition: all 0.2s ease;
        }
        
        .back-link:hover {
          background: rgba(255, 255, 255, 0.2);
          color: white;
          transform: translateY(-2px);
        }
        
        @media (max-width: 768px) {
          .header-container {
            padding: 0 16px;
          }
          
          .logo-text {
            font-size: 1.25rem;
          }
          
          .back-link span {
            display: none;
          }
        }
      `}</style>
    </header>
  );
};

export default SimpleHeader;
