import { apiClient } from '@/src/services/api-client';
import type { BillingSummary } from '@/src/types/billing';

// The Stripe creation routes already exist server-side. This screen still needs a read endpoint.
// TODO: Confirm a billing summary/read endpoint for the mobile client.
const billingSummaryEndpoint = '/api/billing/summary';

export const billingService = {
  async getBillingSummary() {
    return apiClient.request<BillingSummary>(billingSummaryEndpoint);
  },
};
