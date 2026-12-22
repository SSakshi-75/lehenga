import api from './api';

// Maps to SQL Server entities: CustomerProfiles, Addresses, Lehengas, LehengaAvailability,
// Bookings, BookingItems, BookingStatusHistory, BookingAddress, BookingCancellation,
// Payments, SecurityDeposits, Refunds, Transactions, Wishlists, Reviews, Notifications, Coupons
export const customerService = {
  getProfile: () => api.get('/customer/profile'),
  updateProfile: (data) => api.put('/customer/profile', data),

  getAddresses: () => api.get('/customer/addresses'),
  addAddress: (data) => api.post('/customer/addresses', data),
  updateAddress: (id, data) => api.put(`/customer/addresses/${id}`, data),
  deleteAddress: (id) => api.delete(`/customer/addresses/${id}`),

  getBookings: () => api.get('/customer/bookings'),
  getBookingById: (id) => api.get(`/customer/bookings/${id}`),
  createBooking: (data) => api.post('/customer/bookings', data),
  cancelBooking: (id, reason) => api.post(`/customer/bookings/${id}/cancel`, { reason }),
  requestReturn: (id, data) => api.post(`/customer/bookings/${id}/return`, data),

  checkAvailability: (lehengaId, params) => api.get(`/lehengas/${lehengaId}/availability`, { params }),
  validateCoupon: (code, amount) => api.post('/coupons/validate', { code, amount }),

  getWishlist: () => api.get('/customer/wishlists'),
  toggleWishlist: (lehengaId) => api.post('/customer/wishlists/toggle', { lehengaId }),

  getPayments: () => api.get('/customer/payments'),
  getSecurityDeposits: () => api.get('/customer/security-deposits'),
  getRefunds: () => api.get('/customer/refunds'),

  getReviews: () => api.get('/customer/reviews'),
  submitReview: (data) => api.post('/customer/reviews', data),

  getNotifications: () => api.get('/customer/notifications'),
  markNotificationRead: (id) => api.patch(`/customer/notifications/${id}/read`),
};
