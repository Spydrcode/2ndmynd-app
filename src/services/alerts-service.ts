import { backendPaths } from '@/src/config/backend-contract';
import { apiClient } from '@/src/services/api-client';
import type { AlertLevel, ClientAlert, RawClientUpdate } from '@/src/types/alert';

// ── Adapter layer ─────────────────────────────────────────────────────────────
// Alerts are derived from the client_updates array in the /api/reports/history response.
// Only status='published' updates are surfaced in the mobile feed.
// TODO: remove adapter when a dedicated mobile alerts endpoint exists.

type RawHistoryWithUpdates = {
  updates?: RawClientUpdate[];
};

function updateLevel(updateType: RawClientUpdate['update_type']): AlertLevel {
  return updateType === 'milestone' ? 'warning' : 'info';
}

function normalizeClientUpdate(raw: RawClientUpdate): ClientAlert {
  return {
    id: raw.id,
    title: raw.title,
    message: raw.summary ?? '',
    level: updateLevel(raw.update_type),
    createdAt: raw.published_at ?? raw.created_at,
    readAt: null,
  };
}

// ── Service ───────────────────────────────────────────────────────────────────

export const alertsService = {
  async listAlerts(orgId?: string | null) {
    // Reuses the reports history endpoint — it returns both snapshots and client_updates.
    // Mobile reads only the updates array and filters to published items.
    const params = new URLSearchParams({ clientVisibleOnly: 'true' });
    if (orgId) params.set('org_id', orgId);

    const raw = await apiClient.request<RawHistoryWithUpdates>(
      `${backendPaths.alerts.list}?${params.toString()}`
    );

    // ASSUMPTION: the workspace GET /api/reports/history response includes an `updates` key
    // containing client_updates rows. This is unverified — if the key is absent, the feed
    // will be silently empty. Confirm by inspecting a live response.
    const updates = raw.updates ?? [];
    return updates
      .filter((u) => u.status === 'published')
      .map(normalizeClientUpdate);
  },
};
