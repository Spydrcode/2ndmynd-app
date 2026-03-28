export type ReportStatus = 'draft' | 'ready' | 'reviewed';
export type ReportDecisionPriorityLevel = 'immediate' | 'next' | 'watch';
export type ReportSignalStrength = 'early' | 'building' | 'confirmed';
export type ReportSignalDirection = 'positive' | 'negative' | 'mixed' | 'watch';
export type RecommendedActionStatus = 'recommended' | 'in_progress' | 'completed' | 'deferred';
export type PriorDecisionStatus = 'validated' | 'mixed' | 'reconsider';

export type BusinessContextSnapshotItem = {
  id: string;
  label: string;
  value: string;
  note?: string | null;
};

export type PrimaryConstraint = {
  statement: string;
  whyThis: string;
  downstreamNoise?: string[];
  evidenceBuckets?: string[];
};

export type EvidenceSignal = {
  id: string;
  signal: string;
  interpretation: string;
  strength?: ReportSignalStrength | null;
  direction?: ReportSignalDirection | null;
  sourceLabel?: string | null;
};

export type WhyItMattersNow = {
  summary: string;
  ownerCost?: string | null;
  urgencyNote?: string | null;
};

export type DecisionPriority = {
  label: string;
  level: ReportDecisionPriorityLevel;
  summary: string;
  timeframe?: string | null;
};

export type RecommendedNextAction = {
  id: string;
  title: string;
  action: string;
  rationale?: string | null;
  owner?: string | null;
  dueLabel?: string | null;
  status?: RecommendedActionStatus | null;
};

export type PredictiveWatchItem = {
  id: string;
  signal: string;
  implication: string;
  watchWindow?: string | null;
};

export type PriorDecisionReviewItem = {
  id: string;
  decision: string;
  outcome: string;
  lesson?: string | null;
  status?: PriorDecisionStatus | null;
};

export type SignalToMonitorNextRun = {
  id: string;
  signal: string;
  reason: string;
  threshold?: string | null;
  cadence?: string | null;
};

export type ReportSummary = {
  id: string;
  reportLabel: '2nd Look';
  title: string;
  periodLabel: string;
  summary?: string | null;
  publishedAt: string;
  status: ReportStatus;
  primaryConstraintLabel?: string | null;
  decisionPriorityLabel?: string | null;
  whyItMattersNowPreview?: string | null;
};

export type ReportDetail = ReportSummary & {
  businessName?: string | null;
  reportVersion?: string | null;
  businessContextSnapshot?: {
    summary?: string | null;
    items: BusinessContextSnapshotItem[];
  } | null;
  primaryConstraint?: PrimaryConstraint | null;
  evidenceSignals: EvidenceSignal[];
  whyItMattersNow?: WhyItMattersNow | null;
  decisionPriority?: DecisionPriority | null;
  recommendedNextActions: RecommendedNextAction[];
  predictiveWatchlist: PredictiveWatchItem[];
  priorDecisionReview: PriorDecisionReviewItem[];
  signalsToMonitorNextRun: SignalToMonitorNextRun[];
  downloadUrl?: string | null;
  verificationNotes?: string[];
};
