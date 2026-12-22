import api, { withGuestHeader } from './api';

export const bookingService = {
  async createBooking(groupId, payload) {
    const { data } = await api.post(`/groups/${groupId}/booking`, payload);
    return data;
  },
  async getBooking(groupId) {
    const { data } = await api.get(`/groups/${groupId}/booking`, withGuestHeader(groupId));
    return data;
  },
  async cancelBooking(groupId, bookingId) {
    const { data } = await api.patch(`/groups/${groupId}/booking/${bookingId}/cancel`);
    return data;
  },
};
