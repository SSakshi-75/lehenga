import api from './api';

// Maps to SQL Server entities: Vendors, VendorDocuments, VendorApprovals, VendorBankAccounts,
// Lehengas, LehengaImages, LehengaSizes, RentalPricing, LehengaBlocks, LehengaAvailability,
// Bookings, Returns, ReturnInspections, DamageReports, DamageImages, DamageCharges,
// VendorCommissions, VendorPayouts, Reviews, Notifications
export const vendorService = {
  getDashboard: () => api.get('/vendor/dashboard'),
  getProfile: () => api.get('/vendor/profile'),
  updateProfile: (data) => api.put('/vendor/profile', data),

  getLehengas: (params) => api.get('/vendor/lehengas', { params }),
  addLehenga: (formData) =>
    api.post('/vendor/lehengas', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
  updateLehenga: (id, data) => api.put(`/vendor/lehengas/${id}`, data),
  deleteLehenga: (id) => api.delete(`/vendor/lehengas/${id}`),

  getBlocks: (lehengaId) => api.get(`/vendor/lehengas/${lehengaId}/blocks`),
  addBlock: (data) => api.post('/vendor/lehenga-blocks', data),
  removeBlock: (id) => api.delete(`/vendor/lehenga-blocks/${id}`),

  getBookings: (params) => api.get('/vendor/bookings', { params }),
  updateBookingStatus: (id, status, remarks) =>
    api.patch(`/vendor/bookings/${id}/status`, { status, remarks }),

  getReturns: () => api.get('/vendor/returns'),
  submitInspection: (data) => api.post('/vendor/return-inspections', data),
  getDamageReports: () => api.get('/vendor/damage-reports'),
  createDamageReport: (data) => api.post('/vendor/damage-reports', data),

  getBankAccounts: () => api.get('/vendor/bank-accounts'),
  addBankAccount: (data) => api.post('/vendor/bank-accounts', data),

  getEarnings: () => api.get('/vendor/earnings'),
  getCommissions: () => api.get('/vendor/commissions'),
  getPayouts: () => api.get('/vendor/payouts'),
  getReviews: () => api.get('/vendor/reviews'),
  getNotifications: () => api.get('/vendor/notifications'),
};
