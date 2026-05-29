import api from './api';

export const register = (data) =>
  api.post('/auth/register', data);
// data: { name, email, password }

export const login = (data) =>
  api.post('/auth/login', data);
// data: { email, password }

export const logout = () =>
  api.post('/auth/logout');

export const getMe = () =>
  api.get('/auth/me');

export const updateProfile = (data) =>
  api.put('/auth/profile', data);
// data: { name, email, currentPassword, newPassword }