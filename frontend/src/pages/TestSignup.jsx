import { Link } from 'react-router-dom';

function TestSignup() {
  return (
    <div style={{ padding: '2rem', textAlign: 'center' }}>
      <h1>QuickDesk - Test Authentication</h1>
      <div style={{ margin: '2rem 0' }}>
        <h2>Unified Forms (Working)</h2>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', margin: '1rem 0' }}>
          <Link to="/register" style={{ padding: '0.75rem 1.5rem', backgroundColor: '#007bff', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
            Unified Signup
          </Link>
          <Link to="/signin" style={{ padding: '0.75rem 1.5rem', backgroundColor: '#28a745', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
            Unified Login
          </Link>
        </div>
      </div>
      
      <div style={{ margin: '2rem 0' }}>
        <h2>Legacy Forms (May have issues)</h2>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', margin: '1rem 0' }}>
          <Link to="/auth/business/signup" style={{ padding: '0.75rem 1.5rem', backgroundColor: '#6c757d', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
            Business Signup
          </Link>
          <Link to="/auth/customer/signup" style={{ padding: '0.75rem 1.5rem', backgroundColor: '#6c757d', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
            Customer Signup
          </Link>
        </div>
      </div>

      <div style={{ margin: '2rem 0' }}>
        <h2>Protected Pages</h2>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', margin: '1rem 0' }}>
          <Link to="/dashboard" style={{ padding: '0.75rem 1.5rem', backgroundColor: '#17a2b8', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
            Business Dashboard
          </Link>
          <Link to="/customer/dashboard" style={{ padding: '0.75rem 1.5rem', backgroundColor: '#17a2b8', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
            Customer Portal
          </Link>
        </div>
      </div>

      <div style={{ marginTop: '3rem', padding: '1rem', backgroundColor: '#f8f9fa', borderRadius: '5px' }}>
        <h3>Instructions:</h3>
        <p>1. Use the "Unified Signup" to register as either a Business or Customer</p>
        <p>2. Use the "Unified Login" to sign in with your credentials</p>
        <p>3. Business users will be redirected to the Business Dashboard</p>
        <p>4. Customer users will be redirected to the Customer Portal</p>
      </div>
    </div>
  );
}

export default TestSignup;
