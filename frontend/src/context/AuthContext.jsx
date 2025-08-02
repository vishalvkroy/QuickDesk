import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { useGoogleLogin } from '@react-oauth/google';
import API from '../utils/api';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchUser = useCallback(async () => {
    try {
      const response = await API.get('/auth/me');
      setCurrentUser(response.data.data.user);
      setError(null);
    } catch (err) {
      if (err.response?.status !== 401) {
        setError(err.response?.data?.message || 'Failed to fetch user data');
      }
      localStorage.removeItem('token');
      setCurrentUser(null);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      fetchUser();
    } else {
      setLoading(false);
    }
  }, [fetchUser]);

  const login = async (email, password) => {
    try {
      setLoading(true);
      const response = await API.post('/auth/login', { email, password });
      const token = response.data.token;
      const user = response.data.data?.user;
      
      console.log('Login response:', response.data);
      console.log('User from login:', user);
      
      localStorage.setItem('token', token);
      setCurrentUser(user);
      toast.success('Login successful!');
      
      // Redirect based on user type with proper delay
      if (user?.userType === 'business') {
        console.log('Redirecting business user to dashboard');
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 500);
      } else if (user?.userType === 'customer') {
        console.log('Redirecting customer user to customer dashboard');
        setTimeout(() => {
          window.location.href = '/customer/dashboard';
        }, 500);
      } else {
        console.log('Redirecting to home page');
        setTimeout(() => {
          window.location.href = '/';
        }, 500);
      }
    } catch (err) {
      const message = err.response?.data?.message || 'Login failed';
      setError(message);
      toast.error(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  // Google login handler
  const handleGoogleSuccess = async (tokenResponse) => {
    try {
      setLoading(true);
      
      // Get user info from Google
      const userInfoResponse = await fetch(
        `https://www.googleapis.com/oauth2/v2/userinfo?access_token=${tokenResponse.access_token}`
      );
      const googleUser = await userInfoResponse.json();

      // Send to backend for authentication
      const response = await API.post('/auth/google-login', {
        googleId: googleUser.id,
        email: googleUser.email,
        name: googleUser.name,
        picture: googleUser.picture
      });

      localStorage.setItem('token', response.data.token);
      await fetchUser();
      toast.success('Google login successful!');
      window.location.href = '/dashboard';
    } catch (err) {
      const message = err.response?.data?.message || 'Google login failed';
      setError(message);
      toast.error(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  const signup = async (userData) => {
    try {
      setLoading(true);
      
      // Transform data to match backend expectations
      const signupData = {
        name: userData.fullName || userData.name,
        email: userData.email,
        password: userData.password,
        userType: userData.userType,
        // Business-specific fields
        ...(userData.userType === 'business' && {
          businessName: userData.businessName,
          businessType: userData.businessType,
          position: userData.position,
          phoneNumber: userData.phoneNumber
        })
      };
      
      console.log('Signup data being sent:', signupData);
      const response = await API.post('/auth/signup', signupData);
      
      const token = response.data.token;
      const user = response.data.data?.user;
      
      localStorage.setItem('token', token);
      setCurrentUser(user);
      toast.success('Signup successful!');
      
      // Redirect based on user type
      if (user?.userType === 'business') {
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 500);
      } else {
        setTimeout(() => {
          window.location.href = '/customer/dashboard';
        }, 500);
      }
    } catch (err) {
      const message = err.response?.data?.message || 'Signup failed';
      setError(message);
      toast.error(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  // Google login using useGoogleLogin hook
  const googleLogin = useGoogleLogin({
    onSuccess: handleGoogleSuccess,
    onError: (error) => {
      console.error('Google login error:', error);
      setError('Google login failed');
      toast.error('Google login failed');
    }
  });

  const logout = () => {
    localStorage.removeItem('token');
    setCurrentUser(null);
    toast.success('Logged out successfully');
    // Optionally call backend logout endpoint if available
    // API.post('/auth/logout');
  };

  const value = {
    currentUser,
    loading,
    error,
    login,
    googleLogin,
    handleGoogleSuccess,
    signup,
    logout,
    refreshUser: fetchUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
}
