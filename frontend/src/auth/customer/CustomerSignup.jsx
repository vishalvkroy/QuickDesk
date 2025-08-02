import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './LoginSignup.css';

const customerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

function CustomerSignup() {
  const { signup } = useAuth();
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(customerSchema),
  });

  async function onSubmit(data) {
    try {
      setLoading(true);
      setError('');

      const signupData = {
        name: data.name,
        email: data.email,
        password: data.password,
        userType: 'customer',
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
          <h1 className="auth-logo">QuickDesk Customer</h1>
        </div>
        <div className="auth-card">
          <div className="auth-card-header">
            <h2>Create your account</h2>
            <p>Join us to manage and track all your activities</p>
          </div>
          {error && <div className="error-message">{error}</div>}
          <form onSubmit={handleSubmit(onSubmit)} className="auth-form">
            <div className="form-field">
              <label htmlFor="name">Full name</label>
              <input
                id="name"
                type="text"
                {...register('name')}
                className={errors.name ? 'error' : ''}
                disabled={loading}
                placeholder="Enter your full name"
              />
              {errors.name && <span className="field-error">{errors.name.message}</span>}
            </div>
            <div className="form-field">
              <label htmlFor="email">Email address</label>
              <input
                id="email"
                type="email"
                {...register('email')}
                className={errors.email ? 'error' : ''}
                disabled={loading}
                placeholder="Enter your email"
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
            <p>Already have an account? <Link to="/auth/customer/login">Sign in</Link></p>
            <p>Looking for business solutions? <Link to="/auth/business/signup">Create a business account</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CustomerSignup;
