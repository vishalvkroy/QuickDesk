import { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiBuilding, FiUser, FiArrowRight } from 'react-icons/fi';
import './LoginSelector.css';

const LoginSelector = () => {
  return (
    <div className="login-selector-page">
      <div className="login-selector-container">
        <div className="selector-header">
          <h1 className="selector-logo">NeuroDesk</h1>
          <h2>Welcome Back!</h2>
          <p>Choose your account type to continue</p>
        </div>
        
        <div className="login-options">
          <Link to="/auth/business/login" className="login-option-card">
            <div className="option-icon">
              <FiBuilding size={40} />
            </div>
            <h3>Business Login</h3>
            <p>Access your business dashboard</p>
            <div className="option-action">
              <FiArrowRight size={20} />
            </div>
          </Link>
          
          <Link to="/auth/customer/login" className="login-option-card">
            <div className="option-icon">
              <FiUser size={40} />
            </div>
            <h3>Customer Login</h3>
            <p>Access your support portal</p>
            <div className="option-action">
              <FiArrowRight size={20} />
            </div>
          </Link>
        </div>
        
        <div className="selector-footer">
          <p>Don't have an account? <Link to="/">Get Started</Link></p>
        </div>
      </div>
    </div>
  );
};

export default LoginSelector;
