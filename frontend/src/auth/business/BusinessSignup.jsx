import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './BusinessSignup.css';

const businessSchema = z.object({
  businessName: z.string().min(2, 'Business name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  businessType: z.string().min(2, 'Business type is required'),
  fullName: z.string().min(2, 'Full name must be at least 2 characters'),
  position: z.string().min(2, 'Position must be at least 2 characters'),
  phoneNumber: z.string().min(6, 'Please provide a valid phone number'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

function BusinessSignup() {
  const { signup } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(businessSchema),
  });

  async function onSubmit(data) {
    try {
      setLoading(true);
      setError('');

      const signupData = {
        businessName: data.businessName,
        email: data.email,
        businessType: data.businessType,
        fullName: data.fullName,
        position: data.position,
        phoneNumber: data.phoneNumber,
        password: data.password,
        userType: 'business',
      };

      await signup(signupData);
    } catch (err) {
      setError(err.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h1 className="auth-logo">NeuroDesk Business</h1>
        </div>
        <div className="auth-card">
          <div className="auth-card-header">
            <h2>Register your business</h2>
            <p>Create a business account to manage your services</p>
          </div>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
            <div className="form-field">
              <label htmlFor="businessName">Business name</label>
              <input
                id="businessName"
                type="text"
                {...register('businessName')}
                className={errors.businessName ? 'error' : ''}
                disabled={loading}
                placeholder="Enter your business name"
              />
              {errors.businessName && <span className="field-error">{errors.businessName.message}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="businessType">Business type</label>
              <input
                id="businessType"
                type="text"
                {...register('businessType')}
                className={errors.businessType ? 'error' : ''}
                disabled={loading}
                placeholder="e.g., SaaS, Retail"
              />
              {errors.businessType && <span className="field-error">{errors.businessType.message}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="fullName">Full name</label>
              <input
                id="fullName"
                type="text"
                {...register('fullName')}
                className={errors.fullName ? 'error' : ''}
                disabled={loading}
                placeholder="Enter your full name"
              />
              {errors.fullName && <span className="field-error">{errors.fullName.message}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="position">Position</label>
              <input
                id="position"
                type="text"
                {...register('position')}
                className={errors.position ? 'error' : ''}
                disabled={loading}
                placeholder="Your position in the company"
              />
              {errors.position && <span className="field-error">{errors.position.message}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="phoneNumber">Phone number</label>
              <input
                id="phoneNumber"
                type="text"
                {...register('phoneNumber')}
                className={errors.phoneNumber ? 'error' : ''}
                disabled={loading}
                placeholder="Your contact number"
              />
              {errors.phoneNumber && <span className="field-error">{errors.phoneNumber.message}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="email">Business email</label>
              <input
                id="email"
                type="email"
                {...register('email')}
                className={errors.email ? 'error' : ''}
                disabled={loading}
                placeholder="Enter your business email"
              />
              {errors.email && <span className="field-error">{errors.email.message}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                {...register('password')}
                className={errors.password ? 'error' : ''}
                disabled={loading}
                placeholder="Create a password"
              />
              {errors.password && <span className="field-error">{errors.password.message}</span>}
            </div>
            <button type="submit" className="primary-btn" disabled={loading}>
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>
          <div className="auth-footer">
            <p>Already have an account? <Link to="/auth/business/login">Sign in</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BusinessSignup;
