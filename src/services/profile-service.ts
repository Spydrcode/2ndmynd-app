import { apiClient } from '@/src/services/api-client';
import type { CurrentOrgProfile } from '@/src/types/org';

// TODO: Confirm the current org profile endpoint and response contract.
const profileEndpoint = '/api/client/profile';

export const profileService = {
  async getCurrentOrgProfile() {
    return apiClient.request<CurrentOrgProfile>(profileEndpoint);
  },
};
