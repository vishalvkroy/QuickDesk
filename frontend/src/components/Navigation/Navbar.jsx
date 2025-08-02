import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMenu, 
  FiX, 
  FiChevronDown, 
  FiUsers, 
  FiArrowRight,
  FiZap,
  FiHeadphones,
  FiDollarSign,
  FiHome
} from 'react-icons/fi';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showGettingStarted, setShowGettingStarted] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleGetStarted = () => {
    setShowGettingStarted(true);
    setIsMenuOpen(false);
  };

  const handleUserTypeSelection = (userType, action = 'signup') => {
    setShowGettingStarted(false);
    if (action === 'signup') {
      navigate(`/auth/${userType}/signup`);
    } else {
      navigate(`/auth/${userType}/login`);
    }
  };

  const navItems = [
    { name: 'Features', href: '#features', isAnchor: true },
    { name: 'Pricing', href: '/pricing' },
    { name: 'Help Center', href: '/help' },
    { name: 'Blog', href: '/blog' },
  ];

  const handleNavClick = (item, e) => {
    if (item.isAnchor) {
      e.preventDefault();
      const element = document.querySelector(item.href);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <>
      <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : ''}`}>
        <div className="navbar-container">
          {/* Logo */}
          <Link to="/" className="navbar-logo">
            <div className="logo-icon">
              <FiZap />
            </div>
            <span className="logo-text">QuickDesk</span>
            <span className="logo-badge">AI</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="navbar-menu">
            {navItems.map((item) => (
              item.isAnchor ? (
                <a
                  key={item.name}
                  href={item.href}
                  className="navbar-link"
                  onClick={(e) => handleNavClick(item, e)}
                >
                  {item.name}
                </a>
              ) : (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`navbar-link ${location.pathname === item.href ? 'active' : ''}`}
                >
                  {item.name}
                </Link>
              )
            ))}
          </div>

          {/* Desktop Actions */}
          <div className="navbar-actions">
            <Link to="/demo" className="navbar-link demo-link">
              <FiHeadphones size={16} />
              Watch Demo
            </Link>
            <button
              onClick={handleGetStarted}
              className="btn-primary getting-started-btn"
            >
              Getting Started
              <FiArrowRight size={16} />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="mobile-menu-button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              className="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mobile-menu-content">
                {navItems.map((item) => (
                  item.isAnchor ? (
                    <a
                      key={item.name}
                      href={item.href}
                      className="mobile-menu-link"
                      onClick={(e) => {
                        handleNavClick(item, e);
                        setIsMenuOpen(false);
                      }}
                    >
                      {item.name}
                    </a>
                  ) : (
                    <Link
                      key={item.name}
                      to={item.href}
                      className="mobile-menu-link"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.name}
                    </Link>
                  )
                ))}
                <div className="mobile-menu-divider" />
                <Link
                  to="/demo"
                  className="mobile-menu-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <FiHeadphones size={16} />
                  Watch Demo
                </Link>
                <button
                  onClick={handleGetStarted}
                  className="mobile-menu-cta"
                >
                  Getting Started
                  <FiArrowRight size={16} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Getting Started Modal */}
      <AnimatePresence>
        {showGettingStarted && (
          <motion.div
            className="modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowGettingStarted(false)}
          >
            <motion.div
              className="getting-started-modal"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 20, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="modal-header">
                <h3>Get Started with QuickDesk</h3>
                <p>Choose your account type to begin your journey</p>
                <button
                  className="modal-close"
                  onClick={() => setShowGettingStarted(false)}
                >
                  <FiX />
                </button>
              </div>

              <div className="user-type-selection">
                <motion.div
                  className="user-type-card business-card"
                  onClick={() => handleUserTypeSelection('business')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="card-header">
                    <div className="card-icon business-icon">
                      <FiHome />
                    </div>
                    <h4>For Business</h4>
                    <p>Provide world-class customer support</p>
                  </div>
                  <div className="card-features">
                    <div className="feature-item">
                      <FiZap size={14} />
                      <span>AI-powered ticket management</span>
                    </div>
                    <div className="feature-item">
                      <FiUsers size={14} />
                      <span>Team collaboration tools</span>
                    </div>
                    <div className="feature-item">
                      <FiDollarSign size={14} />
                      <span>Advanced analytics & insights</span>
                    </div>
                  </div>
                  <div className="card-action">
                    <span>Sign up as Business</span>
                    <FiArrowRight />
                  </div>
                </motion.div>

                <motion.div
                  className="user-type-card customer-card"
                  onClick={() => handleUserTypeSelection('customer')}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <div className="card-header">
                    <div className="card-icon customer-icon">
                      <FiUsers />
                    </div>
                    <h4>For Customers</h4>
                    <p>Get fast, reliable support</p>
                  </div>
                  <div className="card-features">
                    <div className="feature-item">
                      <FiHeadphones size={14} />
                      <span>Submit & track support tickets</span>
                    </div>
                    <div className="feature-item">
                      <FiZap size={14} />
                      <span>Real-time status updates</span>
                    </div>
                    <div className="feature-item">
                      <FiUsers size={14} />
                      <span>Access support history</span>
                    </div>
                  </div>
                  <div className="card-action">
                    <span>Sign up as Customer</span>
                    <FiArrowRight />
                  </div>
                </motion.div>
              </div>

              <div className="modal-footer">
                <p>Already have an account?</p>
                <div className="login-options">
                  <button
                    onClick={() => handleUserTypeSelection('business', 'login')}
                    className="login-link business-login"
                  >
                    Login as Business
                  </button>
                  <span className="separator">or</span>
                  <button
                    onClick={() => handleUserTypeSelection('customer', 'login')}
                    className="login-link customer-login"
                  >
                    Login as Customer
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
