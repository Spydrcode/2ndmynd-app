// ── Raw shape from workspace messages table ──────────────────────────────────
// Returned by GET/POST /api/messages?channel=client.
// Mobile normalizes this into SupportRequest before use.
export type RawMessage = {
  id: string;
  org_id?: string | null;
  channel?: string | null;
  sender_user_id?: string | null;
  body: string;
  attachments?: unknown | null;
  context?: { subject?: string | null } | null;
  created_at: string;
};

// ── Normalized mobile view ────────────────────────────────────────────────────
// 'open' is the only status — workspace messages table has no status column.
// The subject is carried in context JSONB on the workspace side.
export type SupportRequestStatus = "open";

export type SupportRequest = {
  id: string;
  subject: string;
  messagePreview?: string | null;
  status: SupportRequestStatus;
  createdAt: string;
};

export type CreateSupportRequestInput = {
  subject: string;
  message: string;
};
