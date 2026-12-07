import { apiClient } from './api.js';

export const contentService = {
  getHealth: () => apiClient.get('/health'),
  getScriptures: (params) => apiClient.get('/scriptures', { params }),
  getScriptureBySlug: (slug) => apiClient.get(`/scriptures/${slug}`),
  getDailyShloka: () => apiClient.get('/scriptures/daily-shloka'),
  getShlokas: (params) => apiClient.get('/scriptures/shlokas', { params }),
  getMantras: (params) => apiClient.get('/scriptures/mantras', { params }),
  getArticles: (params) => apiClient.get('/knowledge/articles', { params }),
  getArticleBySlug: (slug) => apiClient.get(`/knowledge/articles/${slug}`),
  createArticle: (payload) => apiClient.post('/knowledge/articles', payload),
  getPujas: (params) => apiClient.get('/pujas', { params }),
  getPujaBySlug: (slug) => apiClient.get(`/pujas/${slug}`),
  getTodayPanchanga: (date) => apiClient.get('/calendar/today', { params: date ? { date } : {} }),
  getCalendarEvents: (params) => apiClient.get('/calendar/events', { params }),
  calculateNumerology: (payload) => apiClient.post('/calendar/numerology/calculate', payload),
};
