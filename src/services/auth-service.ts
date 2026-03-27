import { apiClient } from '@/src/services/api-client';
import type { SessionResponse, SignInInput } from '@/src/types/auth';

// TODO: Confirm the auth/session contract with the web backend.
const authEndpoints = {
  signIn: '/api/auth/session',
  currentSession: '/api/auth/session',
} as const;

export const authService = {
  async signIn(input: SignInInput) {
    return apiClient.request<SessionResponse>(authEndpoints.signIn, {
      method: 'POST',
      body: JSON.stringify(input),
    });
  },

  async getCurrentSession() {
    return apiClient.request<SessionResponse>(authEndpoints.currentSession);
  },
};
