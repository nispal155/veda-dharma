import { apiClient } from './api.js';

export const aiService = {
  ask: (payload) => apiClient.post('/ai/ask', payload),
  getHistory: () => apiClient.get('/ai/history'),
};
