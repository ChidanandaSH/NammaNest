import api from './api';

export const authService = {
  register: (data) => api.post('/auth/register/', data),
  login: (email, password) => api.post('/auth/login/', { email, password }),
  refresh: (refresh) => api.post('/auth/refresh/', { refresh }),
  profile: () => api.get('/auth/profile/'),
  updateProfile: (data) => api.patch('/auth/profile/', data),
  changePassword: (data) => api.post('/auth/change-password/', data),
};

export const localityService = {
  list: () => api.get('/localities/'),
  detail: (id) => api.get(`/localities/${id}/`),
};

export const favoriteService = {
  list: () => api.get('/favorites/'),
  add: (propertyId) => api.post('/favorites/', { property: propertyId }),
  remove: (favoriteId) => api.delete(`/favorites/${favoriteId}/`),
  savedSearches: () => api.get('/favorites/saved-searches/'),
  saveSearch: (data) => api.post('/favorites/saved-searches/', data),
  deleteSavedSearch: (id) => api.delete(`/favorites/saved-searches/${id}/`),
};

export const inquiryService = {
  list: () => api.get('/inquiries/'),
  create: (data) => api.post('/inquiries/', data),
  detail: (id) => api.get(`/inquiries/${id}/`),
};

export const visitService = {
  list: () => api.get('/visits/'),
  create: (data) => api.post('/visits/', data),
  update: (id, data) => api.patch(`/visits/${id}/`, data),
  cancel: (id) => api.patch(`/visits/${id}/`, { status: 'CANCELLED' }),
};

export const leadService = {
  list: (params = {}) => api.get('/leads/', { params }),
  detail: (id) => api.get(`/leads/${id}/`),
  update: (id, data) => api.patch(`/leads/${id}/`, data),
  create: (data) => api.post('/leads/', data),
};

export const notificationService = {
  list: () => api.get('/notifications/'),
  markRead: (id) => api.patch(`/notifications/${id}/`, { is_read: true }),
  markAllRead: () => api.post('/notifications/mark-all-read/'),
};

export const rentalService = {
  applications: () => api.get('/rentals/applications/'),
  apply: (data) => api.post('/rentals/applications/', data),
  updateApplication: (id, data) => api.patch(`/rentals/applications/${id}/`, data),
  agreements: () => api.get('/rentals/agreements/'),
  payments: () => api.get('/rentals/payments/'),
  maintenance: () => api.get('/rentals/maintenance/'),
  createMaintenance: (data) => api.post('/rentals/maintenance/', data),
  updateMaintenance: (id, data) => api.patch(`/rentals/maintenance/${id}/`, data),
};

export const reportService = {
  create: (data) => api.post('/reports/', data),
};

export const reviewService = {
  list: (params = {}) => api.get('/reviews/', { params }),
  create: (data) => api.post('/reviews/', data),
};

export const adminService = {
  users: (params = {}) => api.get('/admin/users/', { params }),
  properties: (params = {}) => api.get('/admin/properties/', { params }),
  analytics: () => api.get('/admin/analytics/'),
  reports: (params = {}) => api.get('/reports/', { params }),
  approveProperty: (id) => api.patch(`/admin/properties/${id}/`, { status: 'ACTIVE', verification_status: 'VERIFIED' }),
  rejectProperty: (id, reason) => api.patch(`/admin/properties/${id}/`, { status: 'REJECTED', rejection_reason: reason }),
};

export const analyticsService = {
  seller: () => api.get('/analytics/seller/'),
  agent: () => api.get('/analytics/agent/'),
};
