import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
  FiHome, 
  FiUsers, 
  FiSettings, 
  FiLogOut,
  FiMenu,
  FiX,
  FiUser,
  FiBell,
  FiSearch,
  FiBarChart2,
  FiTag
} from 'react-icons/fi';
import './DashboardNav.css';

export const DashboardNav = () => {
  const { currentUser, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);

  const navigationItems = [
    { path: '/dashboard', icon: FiHome, label: 'Dashboard', exact: true },
    { path: '/tickets', icon: FiTag, label: 'Tickets' },
    { path: '/customers', icon: FiUsers, label: 'Customers' },
    { path: '/analytics', icon: FiBarChart2, label: 'Analytics' },
    { path: '/settings', icon: FiSettings, label: 'Settings' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isActiveRoute = (path, exact = false) => {
    if (exact) {
      return location.pathname === path;
    }
    return location.pathname.startsWith(path);
  };

  return (
    <nav className="dashboard-nav">
      {/* Top Navigation Bar */}
      <div className="nav-header">
        <div className="nav-brand">
          <Link to="/dashboard" className="brand-link">
            <div className="brand-logo">
              <FiTag size={24} />
            </div>
            <span className="brand-text">QuickDesk</span>
          </Link>
        </div>

        {/* Search Bar */}
        <div className="nav-search">
          <div className="search-input-wrapper">
            <FiSearch className="search-icon" />
            <input 
              type="text" 
              placeholder="Search tickets, customers..." 
              className="search-input"
            />
          </div>
        </div>

        {/* Right Side Actions */}
        <div className="nav-actions">
          <button className="nav-action-btn">
            <FiBell size={18} />
            <span className="notification-badge">3</span>
          </button>

          {/* Profile Dropdown */}
          <div className="profile-dropdown">
            <button 
              className="profile-btn"
              onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
            >
              <div className="profile-avatar">
                {currentUser?.avatar ? (
                  <img src={currentUser.avatar} alt={currentUser.name} />
                ) : (
                  <FiUser size={16} />
                )}
              </div>
              <span className="profile-name">{currentUser?.name}</span>
            </button>

            {isProfileMenuOpen && (
              <div className="profile-menu">
                <div className="profile-menu-header">
                  <p className="profile-menu-name">{currentUser?.name}</p>
                  <p className="profile-menu-email">{currentUser?.email}</p>
                </div>
                <div className="profile-menu-divider"></div>
                <Link to="/profile" className="profile-menu-item">
                  <FiUser size={16} />
                  Profile Settings
                </Link>
                <Link to="/settings" className="profile-menu-item">
                  <FiSettings size={16} />
                  Account Settings
                </Link>
                <div className="profile-menu-divider"></div>
                <button onClick={handleLogout} className="profile-menu-item logout">
                  <FiLogOut size={16} />
                  Sign Out
                </button>
              </div>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="mobile-menu-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>
        </div>
      </div>

      {/* Side Navigation */}
      <div className={`nav-sidebar ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
        <div className="nav-menu">
          {navigationItems.map((item) => {
            const Icon = item.icon;
            const isActive = isActiveRoute(item.path, item.exact);

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-menu-item ${isActive ? 'active' : ''}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Icon size={18} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="mobile-menu-overlay"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </nav>
  );
};
