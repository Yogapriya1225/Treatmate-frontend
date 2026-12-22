import api, { withGuestHeader, setGuestToken, setGuestTokenByInvite } from './api';

export const participantService = {
  async joinGroup(inviteCode, payload) {
    const { data } = await api.post(
      `/groups/join/${encodeURIComponent(inviteCode)}`,
      payload,
      withGuestHeader(null, inviteCode)
    );
    if (data.guestToken) {
      setGuestToken(data.groupId, data.guestToken);
      setGuestTokenByInvite(inviteCode, data.guestToken);
    }
    return data;
  },
  async getParticipants(groupId) {
    const { data } = await api.get(`/groups/${groupId}/participants`, withGuestHeader(groupId));
    return data;
  },
  async getMyPreferences(groupId) {
    const { data } = await api.get(`/groups/${groupId}/my-preferences`, withGuestHeader(groupId));
    return data;
  },
  async updatePreferences(groupId, payload) {
    const { data } = await api.patch(
      `/groups/${groupId}/preferences`,
      payload,
      withGuestHeader(groupId)
    );
    return data;
  },
  async vote(groupId, recommendationId) {
    const { data } = await api.post(
      `/groups/${groupId}/vote`,
      { recommendationId },
      withGuestHeader(groupId)
    );
    return data;
  },
  async finalizePlan(groupId, recommendationId) {
    const { data } = await api.post(`/groups/${groupId}/finalize`, { recommendationId });
    return data;
  },
};
