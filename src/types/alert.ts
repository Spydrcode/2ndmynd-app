// ── Raw shape from workspace client_updates table ────────────────────────────
// Extracted from the updates[] array in the /api/reports/history response.
// Mobile normalizes this into ClientAlert before use.
export type RawClientUpdate = {
  id: string;
  org_id?: string | null;
  title: string;
  summary?: string | null;
  update_type?: "daily" | "weekly" | "monthly" | "milestone" | "custom" | null;
  status?: "draft" | "ready" | "published" | "archived" | null;
  published_at?: string | null;
  created_at: string;
};

// ── Normalized mobile view ────────────────────────────────────────────────────
export type AlertLevel = "info" | "warning" | "critical";

export type ClientAlert = {
  id: string;
  title: string;
  message: string;
  level: AlertLevel;
  createdAt: string;
  readAt?: string | null;
};
