import { backendPaths } from '@/src/config/backend-contract';
import { apiClient } from '@/src/services/api-client';
import type { CreateSupportRequestInput, SupportRequest } from '@/src/types/request';

// TODO(contract): Verify backendContract.endpoints.requests and whether threaded messages are separate.

export const requestsService = {
  async listRequests() {
    return apiClient.request<SupportRequest[]>(backendPaths.requests.list);
  },

  async createRequest(input: CreateSupportRequestInput) {
    return apiClient.request<SupportRequest>(backendPaths.requests.create, {
      method: 'POST',
      body: JSON.stringify(input),
    });
  },
};
