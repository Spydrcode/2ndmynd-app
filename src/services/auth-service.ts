import { backendPaths } from '@/src/config/backend-contract';
import { apiClient } from '@/src/services/api-client';
import type { SessionResponse, SignInInput } from '@/src/types/auth';

// TODO(contract): Verify backendContract.endpoints.auth against the main backend before production release.

export const authService = {
  async signIn(input: SignInInput) {
    return apiClient.request<SessionResponse>(backendPaths.auth.signIn, {
      method: 'POST',
      body: JSON.stringify(input),
    });
  },

  async getCurrentSession() {
    return apiClient.request<SessionResponse>(backendPaths.auth.currentSession);
  },
};
