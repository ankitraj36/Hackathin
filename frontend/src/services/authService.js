import api from './api';

export const authService = {
  async register(userData) {
    const response = await api.post('/auth/register', userData);
    if (response.data.token) {
      localStorage.setItem('fitguard_token', response.data.token);
      localStorage.setItem('fitguard_user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  async login(credentials) {
    const response = await api.post('/auth/login', credentials);
    if (response.data.token) {
      localStorage.setItem('fitguard_token', response.data.token);
      localStorage.setItem('fitguard_user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  logout() {
    localStorage.removeItem('fitguard_token');
    localStorage.removeItem('fitguard_user');
  },

  async getProfile() {
    const response = await api.get('/users/profile');
    return response.data;
  },

  async updateProfile(profileData) {
    const response = await api.put('/users/profile', profileData);
    if (response.data.user) {
      localStorage.setItem('fitguard_user', JSON.stringify(response.data.user));
    }
    return response.data;
  },

  getCurrentUser() {
    const user = localStorage.getItem('fitguard_user');
    return user ? JSON.parse(user) : null;
  },

  getToken() {
    return localStorage.getItem('fitguard_token');
  },

  isAuthenticated() {
    return !!localStorage.getItem('fitguard_token');
  },
};
