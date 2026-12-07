import { apiClient } from './api.js';

export const bookingService = {
  getPandits: (params) => apiClient.get('/pandits', { params }),
  getPanditById: (id) => apiClient.get(`/pandits/${id}`),
  bookPuja: (payload) => apiClient.post('/bookings/puja', payload),
  bookConsultation: (payload) => apiClient.post('/bookings/consultation', payload),
  getMyBookings: () => apiClient.get('/bookings/my'),
  updateStatus: (kind, id, payload) =>
    apiClient.patch(`/bookings/${kind}/${id}/status`, payload),
  getAdminOverview: () => apiClient.get('/admin/overview'),
  verifyPractitioner: (id, verificationStatus) =>
    apiClient.patch(`/admin/pandits/${id}/verify`, { verificationStatus }),
};
