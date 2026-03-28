import { backendPaths } from '@/src/config/backend-contract';
import { apiClient } from '@/src/services/api-client';
import type { ClientAlert } from '@/src/types/alert';

// TODO(contract): Verify backendContract.endpoints.alerts.list and future acknowledgement behavior.

export const alertsService = {
  async listAlerts(limit?: number) {
    const suffix = typeof limit === 'number' ? `?limit=${limit}` : '';

    return apiClient.request<ClientAlert[]>(`${backendPaths.alerts.list}${suffix}`);
  },
};
