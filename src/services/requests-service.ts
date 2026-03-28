import { backendPaths } from '@/src/config/backend-contract';
import { apiClient } from '@/src/services/api-client';
import type { CreateSupportRequestInput, RawMessage, SupportRequest } from '@/src/types/request';

// ── Adapter layer ─────────────────────────────────────────────────────────────
// Maps workspace messages table row → mobile SupportRequest.
// subject is stored in context.subject JSONB on the workspace side.
// status is always 'open' — messages table has no status column.
// TODO: remove adapter when API returns a mobile-normalized shape directly.

function normalizeMessage(raw: RawMessage): SupportRequest {
  const fallback = raw.body.length > 60 ? `${raw.body.substring(0, 60)}…` : raw.body;
  const subject = raw.context?.subject ?? fallback;

  return {
    id: raw.id,
    subject,
    messagePreview: raw.body,
    status: 'open',
    createdAt: raw.created_at,
  };
}

// ── Service ───────────────────────────────────────────────────────────────────

export const requestsService = {
  async listRequests(orgId?: string | null) {
    const params = new URLSearchParams({ channel: 'client' });
    if (orgId) params.set('org_id', orgId);

    const raw = await apiClient.request<RawMessage[]>(
      `${backendPaths.requests.list}?${params.toString()}`
    );

    if (!Array.isArray(raw)) return [];
    return raw.map(normalizeMessage);
  },

  async createRequest(input: CreateSupportRequestInput, orgId?: string | null) {
    const body: Record<string, unknown> = {
      channel: 'client',
      body: input.message,
      context: { subject: input.subject },
    };

    // Workspace messages route reads org_id from the POST body for requireOrgAccess.
    if (orgId) {
      body.org_id = orgId;
    }

    const raw = await apiClient.request<RawMessage>(backendPaths.requests.create, {
      method: 'POST',
      body: JSON.stringify(body),
    });

    return normalizeMessage(raw);
  },
};
