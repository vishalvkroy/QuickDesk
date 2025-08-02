import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000 // 10 second timeout
});

// Request interceptor
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// Response interceptor
API.interceptors.response.use(
  (response) => {
    // Transform all responses to have consistent structure
    if (response.data && !response.data.status) {
      response.data = {
        status: 'success',
        data: response.data
      };
    }
    return response;
  },
  (error) => {
    // Handle network errors
    if (!error.response) {
      error.response = {
        data: {
          status: 'error',
          message: 'Network Error - Please check your internet connection'
        }
      };
    }

    // Handle specific status codes
    if (error.response.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login?session_expired=true';
    }

    // Transform error response to consistent format
    if (error.response.data && !error.response.data.status) {
      error.response.data = {
        status: 'error',
        message: error.response.data.message || 'An error occurred'
      };
    }

    return Promise.reject(error);
  }
);

// Add cancel token support
API.createCancelToken = () => {
  return axios.CancelToken.source();
};

export default API;