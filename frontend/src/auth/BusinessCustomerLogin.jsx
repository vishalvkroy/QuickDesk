import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Signup.css';

function BusinessCustomerLogin() {
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setFormData({ ...formData, [name]: value });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setLoading(true);
    setError('');
    try {
      await login(formData.email, formData.password);
      alert('Login successful!');
    } catch (err) {
      setError(err.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="signup-container">
      <h1>Login</h1>
      <form onSubmit={handleSubmit} className="signup-form">
        <div className="form-field">
          <label>Email</label>
          <input
            type="email"
            name="email"
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-field">
          <label>Password</label>
          <input
            type="password"
            name="password"
            onChange={handleChange}
            required
          />
        </div>

        {error && <p className="error-message">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
}

export default BusinessCustomerLogin;
