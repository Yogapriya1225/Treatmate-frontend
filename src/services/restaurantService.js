import api from './api';

export const restaurantService = {
  async getRestaurants(params = {}) {
    const { data } = await api.get('/restaurants', { params });
    return data;
  },
  async getRestaurantById(id) {
    const { data } = await api.get(`/restaurants/${id}`);
    return data;
  },
  async getMenu(id) {
    const { data } = await api.get(`/restaurants/${id}/menu`);
    return data;
  },
};
