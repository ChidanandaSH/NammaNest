import api from './api';
export const scheduleVisit = (data) => api.post('/visits', data);
