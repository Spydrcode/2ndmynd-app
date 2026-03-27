export type BillingStatus = 'active' | 'attention' | 'past_due' | 'paused';

export type BillingSummary = {
  status: BillingStatus;
  planLabel: string;
  renewalDate?: string | null;
  lastInvoiceStatus?: string | null;
  outstandingBalanceCents?: number | null;
  contactEmail?: string | null;
};
