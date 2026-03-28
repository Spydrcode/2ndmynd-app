import { backendPaths } from '@/src/config/backend-contract';
import { apiClient } from '@/src/services/api-client';
import {
    isSecondLookOwnerReport,
    type ReportDetailResponse,
    type ReportSummary,
    type SecondLookOwnerReportV1,
} from '@/src/types/report';

// ── Adapter layer ─────────────────────────────────────────────────────────────
// normalizeOwnerReport maps the raw API response to SecondLookOwnerReportV1.
// TODO: remove adapter when backend reliably returns canonical owner_report directly.

function normalizeOwnerReport(raw: unknown): SecondLookOwnerReportV1 {
  if (!raw || typeof raw !== 'object') {
    throw new Error('Report response is empty or invalid.');
  }

  const candidate = raw as Record<string, unknown>;

  // Workspace API wraps the canonical report in { owner_report: ... }
  if ('owner_report' in candidate && isSecondLookOwnerReport(candidate.owner_report)) {
    return candidate.owner_report;
  }

  // Already the canonical shape (e.g. API returns it directly)
  if (isSecondLookOwnerReport(raw)) {
    return raw;
  }

  throw new Error(
    'Report response does not contain a valid SecondLookOwnerReportV1. ' +
      'Expected { owner_report: SecondLookOwnerReportV1 } or a direct canonical report.'
  );
}

// ── Snapshot-based summary list ───────────────────────────────────────────────
// The workspace GET /api/reports/history returns { snapshots: [...], updates: [...] }.
// Reports service reads snapshots. Alerts service reads updates (see alerts-service.ts).
// TODO: remove adapter when backend returns canonical list format directly.

type RawHistoryBundle = {
  snapshots?: Array<{
    id: string;
    title: string;
    summary?: string | null;
    status?: string;
    created_at: string;
    delivered_at?: string | null;
    business?: { name?: string | null } | null;
    business_name?: string | null;
  }>;
  // updates[] is present but consumed by alerts-service, not here.
};

function normalizeReportSummary(raw: RawHistoryBundle['snapshots']): ReportSummary[] {
  if (!Array.isArray(raw)) return [];
  return raw.map((item) => ({
    id: item.id,
    title: item.title,
    summary: item.summary ?? null,
    status: (item.status as ReportSummary['status']) ?? 'draft',
    created_at: item.created_at,
    delivered_at: item.delivered_at ?? null,
    business_name: item.business?.name ?? item.business_name ?? null,
  }));
}

// ── Service ───────────────────────────────────────────────────────────────────

export const reportsService = {
  async listReports(limit?: number): Promise<ReportSummary[]> {
    const params = new URLSearchParams({ clientVisibleOnly: 'true' });
    if (typeof limit === 'number') params.set('limit', String(limit));

    const raw = await apiClient.request<RawHistoryBundle>(
      `${backendPaths.reports.list}?${params.toString()}`
    );

    return normalizeReportSummary(raw.snapshots);
  },

  async getReportDetail(reportId: string): Promise<SecondLookOwnerReportV1> {
    const url = `${backendPaths.reports.detail(reportId)}?type=snapshot`;
    const raw = await apiClient.request<ReportDetailResponse | SecondLookOwnerReportV1>(url);
    return normalizeOwnerReport(raw);
  },
};
