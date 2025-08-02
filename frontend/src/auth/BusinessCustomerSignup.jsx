import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import './Signup.css';

function BusinessCustomerSignup() {
  const { signup } = useAuth();
  const [formData, setFormData] = useState({
    userType: 'customer',
    name: '',
    email: '',
    password: '',
    businessName: '',
    businessType: '',
    position: '',
    phoneNumber: ''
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
      await signup(formData);
      alert('Signup successful!');
    } catch (err) {
      setError(err.message || 'Signup failed. Please try again.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="signup-container">
      <h1>Signup Form</h1>
      <form onSubmit={handleSubmit} className="signup-form">
        <div className="form-field">
          <label>User Type</label>
          <select name="userType" onChange={handleChange} value={formData.userType}>
            <option value="customer">Customer</option>
            <option value="business">Business</option>
          </select>
        </div>

        <div className="form-field">
          <label>Name</label>
          <input
            type="text"
            name="name"
            onChange={handleChange}
            required
          />
        </div>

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

        {formData.userType === 'business' && (
          <>
            <div className="form-field">
              <label>Business Name</label>
              <input
                type="text"
                name="businessName"
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Business Type</label>
              <input
                type="text"
                name="businessType"
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Position</label>
              <input
                type="text"
                name="position"
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-field">
              <label>Phone Number</label>
              <input
                type="text"
                name="phoneNumber"
                onChange={handleChange}
                required
              />
            </div>
          </>
        )}

        {error && <p className="error-message">{error}</p>}

        <button type="submit" disabled={loading}>
          {loading ? 'Signing up...' : 'Signup'}
        </button>
      </form>
    </div>
  );
}

export default BusinessCustomerSignup;

