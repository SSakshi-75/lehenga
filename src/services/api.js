import axios from 'axios';

// Base Axios instance ready for Node.js + Express + Microsoft SQL Server backend
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor attaches JWT access token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('rani_access_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor prepared for RefreshTokens rotation
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest?._retry) {
      originalRequest._retry = true;
      const refreshToken = localStorage.getItem('rani_refresh_token');
      if (refreshToken) {
        try {
          const res = await axios.post(`${API_BASE_URL}/auth/refresh-token`, { refreshToken });
          const { accessToken } = res.data;
          localStorage.setItem('rani_access_token', accessToken);
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return api(originalRequest);
        } catch {
          localStorage.removeItem('rani_access_token');
          localStorage.removeItem('rani_refresh_token');
          localStorage.removeItem('rani_user');
        }
      }
    }
    return Promise.reject(error);
  }
);

export default api;
