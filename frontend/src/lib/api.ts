import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

export const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    const status = err?.response?.status;
    if (status === 401) {
      localStorage.removeItem('authToken');
    }
    return Promise.reject(err);
  }
);

export const setToken = (token: string | null) => {
  if (!token) {
    localStorage.removeItem('authToken');
  } else {
    localStorage.setItem('authToken', token);
  }
};
