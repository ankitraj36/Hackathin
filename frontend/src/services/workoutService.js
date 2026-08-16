import api from './api';

export const workoutService = {
  async createWorkout(workoutData) {
    const response = await api.post('/workouts', workoutData);
    return response.data;
  },

  async getWorkouts(params = {}) {
    const response = await api.get('/workouts', { params });
    return response.data;
  },

  async getWorkoutById(id) {
    const response = await api.get(`/workouts/${id}`);
    return response.data;
  },

  async getProgress() {
    const response = await api.get('/progress');
    return response.data;
  },

  async getAnalytics(params = {}) {
    const response = await api.get('/analytics', { params });
    return response.data;
  },
};
