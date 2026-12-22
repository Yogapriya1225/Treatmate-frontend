import api, { withGuestHeader } from './api';

export const groupService = {
  async createGroup(payload) {
    const { data } = await api.post('/groups', payload);
    return data;
  },
  async getMyPlans() {
    const { data } = await api.get('/groups/my-plans');
    return data;
  },
  async getInviteDetails(inviteCode) {
    const { data } = await api.get(
      `/groups/invite/${encodeURIComponent(inviteCode)}`,
      withGuestHeader(null, inviteCode)
    );
    return data;
  },
  async getGroupById(groupId) {
    const { data } = await api.get(`/groups/${groupId}`, withGuestHeader(groupId));
    return data;
  },
  async updateGroup(groupId, payload) {
    const { data } = await api.patch(`/groups/${groupId}`, payload);
    return data;
  },
  async cancelGroup(groupId) {
    const { data } = await api.delete(`/groups/${groupId}`);
    return data;
  },
  async getDashboard() {
    const { data } = await api.get('/dashboard');
    return data;
  },
  async getDemoAnalytics() {
    const { data } = await api.get('/analytics/demo');
    return data;
  },
};
