import { backendPaths } from '@/src/config/backend-contract';
import { apiClient } from '@/src/services/api-client';
import type { CurrentOrgProfile } from '@/src/types/org';

// TODO(contract): Verify backendContract.endpoints.profile.currentOrg against the main backend.

export const profileService = {
  async getCurrentOrgProfile() {
    return apiClient.request<CurrentOrgProfile>(backendPaths.profile.currentOrg);
  },
};
