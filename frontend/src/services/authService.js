import { apiClient } from './api.js';

export const authService = {
  register: (payload) => apiClient.post('/auth/register', payload),
  login: (payload) => apiClient.post('/auth/login', payload),
  getMe: () => apiClient.get('/auth/me'),
  updateProfile: (payload) => apiClient.patch('/users/profile', payload),
  toggleBookmark: (payload) => apiClient.post('/users/bookmarks/toggle', payload),
  getNotifications: () => apiClient.get('/users/notifications'),
};
