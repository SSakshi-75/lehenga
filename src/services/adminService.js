import api from './api';

// Maps to all administrative SQL Server entities: Users, Vendors, VendorApprovals,
// VendorDocuments, Lehengas, Categories, Sizes, Colors, Fabrics, Bookings, Payments,
// SecurityDeposits, Refunds, Returns, DamageReports, VendorCommissions, VendorPayouts,
// Coupons, Reviews, Notifications, AuditLogs
export const adminService = {
  getDashboard: () => api.get('/admin/dashboard'),

  getUsers: (params) => api.get('/admin/users', { params }),
  updateUserStatus: (id, isActive) => api.patch(`/admin/users/${id}/status`, { isActive }),

  getVendors: (params) => api.get('/admin/vendors', { params }),
  getPendingVendors: () => api.get('/admin/vendor-approvals/pending'),
  reviewVendor: (vendorId, decision, remarks) =>
    api.post(`/admin/vendor-approvals/${vendorId}`, { decision, remarks }),

  getLehengas: (params) => api.get('/admin/lehengas', { params }),
  reviewLehenga: (id, status, remarks) =>
    api.patch(`/admin/lehengas/${id}/review`, { status, remarks }),

  getCategories: () => api.get('/admin/categories'),
  createCategory: (data) => api.post('/admin/categories', data),
  getSizes: () => api.get('/admin/sizes'),
  getColors: () => api.get('/admin/colors'),
  getFabrics: () => api.get('/admin/fabrics'),

  getBookings: (params) => api.get('/admin/bookings', { params }),
  getPayments: () => api.get('/admin/payments'),
  getSecurityDeposits: () => api.get('/admin/security-deposits'),
  getRefunds: () => api.get('/admin/refunds'),
  processRefund: (id, status) => api.patch(`/admin/refunds/${id}`, { status }),

  getReturns: () => api.get('/admin/returns'),
  getDamageReports: () => api.get('/admin/damage-reports'),
  getCommissions: () => api.get('/admin/commissions'),
  getPayouts: () => api.get('/admin/payouts'),
  releasePayout: (id) => api.post(`/admin/payouts/${id}/release`),

  getCoupons: () => api.get('/admin/coupons'),
  saveCoupon: (data) => (data.couponId ? api.put(`/admin/coupons/${data.couponId}`, data) : api.post('/admin/coupons', data)),
  toggleCoupon: (id) => api.patch(`/admin/coupons/${id}/toggle`),

  getReviews: () => api.get('/admin/reviews'),
  moderateReview: (id, status) => api.patch(`/admin/reviews/${id}`, { status }),

  getAuditLogs: (params) => api.get('/admin/audit-logs', { params }),
  getReports: (range) => api.get('/admin/reports', { params: { range } }),
};
