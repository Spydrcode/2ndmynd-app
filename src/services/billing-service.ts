import { backendPaths } from '@/src/config/backend-contract';
import { apiClient } from '@/src/services/api-client';
import type { BillingSummary } from '@/src/types/billing';

// TODO(contract): Verify backendContract.endpoints.billing.summary against the backend read model.

export const billingService = {
  async getBillingSummary() {
    return apiClient.request<BillingSummary>(backendPaths.billing.summary);
  },
};
