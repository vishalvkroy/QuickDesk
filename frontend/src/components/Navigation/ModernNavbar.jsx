import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiMenu, 
  FiX, 
  FiHome, 
  FiUsers, 
  FiBarChart2, 
  FiSettings,
  FiHelpCircle,
  FiDollarSign,
  FiBook,
  FiFileText,
  FiShield,
  FiEdit,
  FiLogIn,
  FiUserPlus,
  FiChevronDown
} from 'react-icons/fi';

const ModernNavbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigationItems = [
    {
      label: 'Platform',
      type: 'dropdown',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: FiHome, protected: true },
        { id: 'tickets', label: 'Tickets', icon: FiEdit, protected: true },
        { id: 'customers', label: 'Customers', icon: FiUsers, protected: true },
        { id: 'analytics', label: 'Analytics', icon: FiBarChart2, protected: true },
        { id: 'settings', label: 'Settings', icon: FiSettings, protected: true },
      ]
    },
    {
      label: 'Solutions',
      type: 'dropdown',
      items: [
        { id: 'civic-services', label: 'Civic Services', icon: FiFileText, protected: true },
        { id: 'onboarding', label: 'Onboarding', icon: FiUserPlus, protected: true },
        { id: 'knowledge-base', label: 'Knowledge Base', icon: FiBook, protected: true },
      ]
    },
    {
      label: 'Resources',
      type: 'dropdown',
      items: [
        { id: 'help', label: 'Help Center', icon: FiHelpCircle, protected: false },
        { id: 'blog', label: 'Blog', icon: FiEdit, protected: false },
        { id: 'pricing', label: 'Pricing', icon: FiDollarSign, protected: false },
      ]
    },
    {
      label: 'Legal',
      type: 'dropdown',
      items: [
        { id: 'privacy', label: 'Privacy Policy', icon: FiShield, protected: false },
        { id: 'terms', label: 'Terms of Service', icon: FiFileText, protected: false },
      ]
    }
  ];

  const handleNavigation = (itemId, isProtected) => {
    if (isProtected) {
      const isAuthenticated = localStorage.getItem('authToken');
      if (!isAuthenticated) {
        navigate('/login');
        return;
      }
    }
    navigate(`/${itemId}`);
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  };

  const toggleDropdown = (index) => {
    setActiveDropdown(activeDropdown === index ? null : index);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-200' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="relative"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-lg">N</span>
              </div>
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur opacity-0 group-hover:opacity-75 transition duration-300"></div>
            </motion.div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">
                NeuroDesk
              </span>
              <span className="text-xs text-gray-500 -mt-1">AI-Powered Support</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-1">
            {navigationItems.map((item, index) => (
              <div key={index} className="relative">
                <button
                  onClick={() => toggleDropdown(index)}
                  className={`flex items-center space-x-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeDropdown === index
                      ? 'bg-blue-50 text-blue-600'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <span>{item.label}</span>
                  <FiChevronDown className={`w-4 h-4 transition-transform duration-200 ${
                    activeDropdown === index ? 'rotate-180' : ''
                  }`} />
                </button>

                <AnimatePresence>
                  {activeDropdown === index && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-gray-200 py-2 z-50"
                    >
                      {item.items.map((subItem) => {
                        const Icon = subItem.icon;
                        return (
                          <button
                            key={subItem.id}
                            onClick={() => handleNavigation(subItem.id, subItem.protected)}
                            className="w-full flex items-center space-x-3 px-4 py-3 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors duration-200"
                          >
                            <Icon className="w-4 h-4 text-gray-400" />
                            <div className="flex flex-col items-start">
                              <span className="font-medium">{subItem.label}</span>
                              {subItem.protected && (
                                <span className="text-xs text-blue-500">Requires login</span>
                              )}
                            </div>
                          </button>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              to="/login"
              className="flex items-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 rounded-lg hover:bg-gray-50 transition-all duration-200"
            >
              <FiLogIn className="w-4 h-4" />
              <span>Sign In</span>
            </Link>
            <Link
              to="/signup"
              className="flex items-center space-x-2 px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium rounded-lg hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105"
            >
              <FiUserPlus className="w-4 h-4" />
              <span>Start Free Trial</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors duration-200"
          >
            {isMobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gray-200 shadow-lg"
          >
            <div className="px-4 py-4 space-y-2">
              {navigationItems.map((section, sectionIndex) => (
                <div key={sectionIndex} className="space-y-1">
                  <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider px-3 py-2">
                    {section.label}
                  </h3>
                  {section.items.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.id}
                        onClick={() => handleNavigation(item.id, item.protected)}
                        className="w-full flex items-center space-x-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 rounded-lg transition-colors duration-200"
                      >
                        <Icon className="w-4 h-4 text-gray-400" />
                        <div className="flex flex-col items-start">
                          <span>{item.label}</span>
                          {item.protected && (
                            <span className="text-xs text-blue-500">Requires login</span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              ))}
              
              <div className="border-t border-gray-200 pt-4 mt-4 space-y-2">
                <Link
                  to="/login"
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2 text-sm font-medium text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-all duration-200"
                >
                  <FiLogIn className="w-4 h-4" />
                  <span>Sign In</span>
                </Link>
                <Link
                  to="/signup"
                  className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium rounded-lg shadow-lg transition-all duration-200"
                >
                  <FiUserPlus className="w-4 h-4" />
                  <span>Start Free Trial</span>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Overlay */}
      {(activeDropdown !== null || isMobileMenuOpen) && (
        <div
          className="fixed inset-0 bg-black/20 backdrop-blur-sm -z-10"
          onClick={() => {
            setActiveDropdown(null);
            setIsMobileMenuOpen(false);
          }}
        />
      )}
    </motion.header>
  );
};

export default ModernNavbar;
