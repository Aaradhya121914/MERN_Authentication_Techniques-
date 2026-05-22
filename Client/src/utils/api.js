import axios from 'axios';

// Axios instance बनाना
const api = axios.create({
  baseURL: 'http://localhost:4000/api', // Backend server का URL
  withCredentials: true, // Cookies के साथ requests भेजने के लिए
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor - हर request से पहले token add करने के लिए
api.interceptors.request.use(
  (config) => {
    // Token localStorage से get करना
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor - response handle करने के लिए
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    // अगर token invalid है तो user को logout करना
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export default api;
