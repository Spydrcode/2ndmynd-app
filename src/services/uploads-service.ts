import { backendPaths } from '@/src/config/backend-contract';
import { apiClient } from '@/src/services/api-client';
import type { CreateUploadInput, RawClientUpload, UploadSummary } from '@/src/types/upload';

// ── Adapter layer ─────────────────────────────────────────────────────────────
// Maps workspace uploads table row → mobile UploadSummary.
// TODO: remove adapter when API returns a mobile-normalized shape directly.

function normalizeUpload(raw: RawClientUpload): UploadSummary {
  const fileName =
    raw.meta?.filename ??
    (raw.storage_path ? raw.storage_path.split('/').pop() ?? 'Untitled' : 'Untitled');

  return {
    id: raw.id,
    fileName,
    description: null,
    createdAt: raw.created_at,
    // Workspace uploads table has no status column; all returned rows are received.
    status: 'received',
    // kind is always 'estimates' for client uploads — internal detail, not user-visible.
    note: null,
  };
}

// ── Service ───────────────────────────────────────────────────────────────────

export const uploadsService = {
  async listUploads(orgId?: string | null, limit?: number) {
    const params = new URLSearchParams();
    if (orgId) params.set('org_id', orgId);
    if (typeof limit === 'number') params.set('limit', String(limit));
    const query = params.toString();

    const raw = await apiClient.request<RawClientUpload[]>(
      `${backendPaths.uploads.list}${query ? `?${query}` : ''}`
    );

    if (!Array.isArray(raw)) return [];
    return raw.map(normalizeUpload);
  },

  async createUpload(input: CreateUploadInput, orgId?: string | null) {
    const formData = new FormData();

    formData.append('file', {
      uri: input.uri,
      name: input.name,
      type: input.mimeType ?? 'application/octet-stream',
    } as never);

    // Workspace route reads org_id from form data to call requireOrgAccess.
    if (orgId) {
      formData.append('org_id', orgId);
    }

    // description is passed through for future backend support.
    // The workspace /api/client-uploads route does not currently read this field.
    if (input.description?.trim()) {
      formData.append('description', input.description.trim());
    }

    const raw = await apiClient.upload<RawClientUpload>(backendPaths.uploads.create, formData);
    return normalizeUpload(raw);
  },
};
