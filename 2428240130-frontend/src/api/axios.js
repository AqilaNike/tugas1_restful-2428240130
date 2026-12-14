import axios from 'axios';
import { API_URL } from '@/config.js';
import { clearToken, getToken } from '@/utils/token.js';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Request interceptor: tempelkan token ke setiap request secara otomatis
api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Response interceptor: jika token ditolak/kedaluwarsa, hapus token dan beri tahu aplikasi
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const dariLogin = err.config?.url?.includes('/auth/login');
    if (err.response?.status === 401 && getToken() && !dariLogin) {
      clearToken();
      window.dispatchEvent(new Event('auth:logout'));
    }
    return Promise.reject(err);
  }
);

export default api;
