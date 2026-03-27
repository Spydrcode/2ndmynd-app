import { apiClient } from '@/src/services/api-client';
import type { ClientAlert } from '@/src/types/alert';

// TODO: Confirm alerts endpoint and whether acknowledgements are supported.
const alertsEndpoint = '/api/client/alerts';

export const alertsService = {
  async listAlerts(limit?: number) {
    const suffix = typeof limit === 'number' ? `?limit=${limit}` : '';

    return apiClient.request<ClientAlert[]>(`${alertsEndpoint}${suffix}`);
  },
};
