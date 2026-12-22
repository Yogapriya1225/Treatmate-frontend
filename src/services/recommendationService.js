import api, { withGuestHeader } from './api';

export const recommendationService = {
  async generate(groupId) {
    const { data } = await api.post(
      `/groups/${groupId}/recommendations`,
      {},
      withGuestHeader(groupId)
    );
    return data;
  },
  async getAll(groupId) {
    const { data } = await api.get(
      `/groups/${groupId}/recommendations`,
      withGuestHeader(groupId)
    );
    return data;
  },
};
