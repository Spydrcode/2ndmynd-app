import { apiClient } from '@/src/services/api-client';
import type { ReportDetail, ReportSummary } from '@/src/types/report';

// TODO: Confirm report endpoints and exact payload shape with the web backend.
const reportsEndpoints = {
  list: '/api/client/reports',
  detail: (reportId: string) => `/api/client/reports/${reportId}`,
} as const;

export const reportsService = {
  async listReports(limit?: number) {
    const suffix = typeof limit === 'number' ? `?limit=${limit}` : '';

    return apiClient.request<ReportSummary[]>(`${reportsEndpoints.list}${suffix}`);
  },

  async getReportDetail(reportId: string) {
    return apiClient.request<ReportDetail>(reportsEndpoints.detail(reportId));
  },
};
