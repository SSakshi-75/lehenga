import api from './api';

// Maps to SQL Server entities: Roles, Users, RefreshTokens, PasswordResetTokens,
// AdminProfiles, Vendors, VendorDocuments, CustomerProfiles
export const authService = {
  login: (payload) => api.post('/auth/login', payload),
  registerCustomer: (payload) => api.post('/auth/register/customer', payload),
  registerVendor: (formData) =>
    api.post('/auth/register/vendor', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  logout: () => api.post('/auth/logout'),
  forgotPassword: (email) => api.post('/auth/forgot-password', { email }),
  resetPassword: (payload) => api.post('/auth/reset-password', payload),
  refreshToken: (refreshToken) => api.post('/auth/refresh-token', { refreshToken }),
  getCurrentUser: () => api.get('/auth/me'),
};
