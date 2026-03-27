export type ReportStatus = 'draft' | 'ready' | 'reviewed';

export type ReportSummary = {
  id: string;
  title: string;
  periodLabel: string;
  summary?: string | null;
  publishedAt: string;
  status: ReportStatus;
};

export type ReportDetailSection = {
  title: string;
  body: string;
};

export type ReportDetail = ReportSummary & {
  body?: string | null;
  sections?: ReportDetailSection[];
  downloadUrl?: string | null;
};
