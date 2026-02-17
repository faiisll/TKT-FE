import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API
export const authAPI = {
  login: (email, password) =>
    api.post('/auth/login', { email, password }),
};

// Tickets API
export const ticketsAPI = {
  create: (data) =>
    api.post('/tickets', data),

  getByNumber: (ticketNumber) =>
    api.get(`/tickets/ticket/${ticketNumber}`),

  list: (params) =>
    api.get('/tickets', { params }),

  getById: (id) =>
    api.get(`/tickets/${id}`),

  update: (id, data) =>
    api.patch(`/tickets/${id}`, data),

  addUpdate: (id, message, status) =>
    api.post(`/tickets/${id}/updates`, { message, status }),

  getUpdates: (id) =>
    api.get(`/tickets/${id}/updates`),

  getTechnicians: () =>
    api.get('/tickets/technicians'),
};

export default api;
