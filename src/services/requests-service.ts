import { apiClient } from '@/src/services/api-client';
import type { CreateSupportRequestInput, SupportRequest } from '@/src/types/request';

// TODO: Confirm support request endpoints and whether threaded messages are returned separately.
const requestsEndpoints = {
  list: '/api/client/requests',
  create: '/api/client/requests',
} as const;

export const requestsService = {
  async listRequests() {
    return apiClient.request<SupportRequest[]>(requestsEndpoints.list);
  },

  async createRequest(input: CreateSupportRequestInput) {
    return apiClient.request<SupportRequest>(requestsEndpoints.create, {
      method: 'POST',
      body: JSON.stringify(input),
    });
  },
};
