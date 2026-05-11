import axios from 'axios';
import useAuthStore from '../store/authStore';

// Create an Axios instance
const api = axios.create({
  // Default base URL. This can be updated once the actual backend URL is confirmed.
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8080',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add the auth token
api.interceptors.request.use(
  (config) => {
    const token = useAuthStore.getState().token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor to handle 401 Unauthorized
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      // Token might be expired or invalid
      useAuthStore.getState().logout();
      // Optional: redirect to login
    }
    return Promise.reject(error);
  }
);

export default api;
