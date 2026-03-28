import { backendPaths } from '@/src/config/backend-contract';
import { apiClient } from '@/src/services/api-client';
import type { ReportDetail, ReportSummary } from '@/src/types/report';

// TODO(contract): Verify backendContract.endpoints.reports payload shape and exact 2nd Look field names.

function normalizeReportSummary(report: ReportSummary) {
  return {
    ...report,
    reportLabel: report.reportLabel ?? ('2nd Look' as const),
  } as ReportSummary;
}

function normalizeReportDetail(report: ReportDetail) {
  return {
    ...report,
    reportLabel: report.reportLabel ?? ('2nd Look' as const),
    evidenceSignals: report.evidenceSignals ?? [],
    recommendedNextActions: report.recommendedNextActions ?? [],
    predictiveWatchlist: report.predictiveWatchlist ?? [],
    priorDecisionReview: report.priorDecisionReview ?? [],
    signalsToMonitorNextRun: report.signalsToMonitorNextRun ?? [],
    verificationNotes: report.verificationNotes ?? [],
  } as ReportDetail;
}

export const reportsService = {
  async listReports(limit?: number) {
    const suffix = typeof limit === 'number' ? `?limit=${limit}` : '';

    const reports = await apiClient.request<ReportSummary[]>(
      `${backendPaths.reports.list}${suffix}`
    );

    return reports.map(normalizeReportSummary);
  },

  async getReportDetail(reportId: string) {
    const report = await apiClient.request<ReportDetail>(backendPaths.reports.detail(reportId));
    return normalizeReportDetail(report);
  },
};
