import api from './api';

export const propertyService = {
  list: (params = {}) => api.get('/properties/', { params }),
  detail: (id) => api.get(`/properties/${id}/`),
  mapBounds: (params) => api.get('/properties/map/', { params }),
  similar: (id) => api.get(`/properties/${id}/similar/`),
  create: (data) => api.post('/properties/', data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  update: (id, data) => api.patch(`/properties/${id}/`, data, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  delete: (id) => api.delete(`/properties/${id}/`),
  myProperties: (params = {}) => api.get('/properties/', { params: { ...params, my_properties: true } }),
  uploadImage: (propertyId, formData) =>
    api.post(`/properties/${propertyId}/images/`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
  deleteImage: (propertyId, imageId) =>
    api.delete(`/properties/${propertyId}/images/${imageId}/`),
};

export const amenityService = {
  list: () => api.get('/properties/amenities/'),
};
