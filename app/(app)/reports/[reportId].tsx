import { useLocalSearchParams } from 'expo-router';
import * as Linking from 'expo-linking';
import { StyleSheet, Text, View } from 'react-native';

import { ReportSectionCard } from '@/src/components/cards/report-section-card';
import { StatusBadge } from '@/src/components/feedback/status-badge';
import { ErrorState } from '@/src/components/feedback/error-state';
import { LoadingState } from '@/src/components/feedback/loading-state';
import { ActionButton } from '@/src/components/forms/action-button';
import { ScreenContainer } from '@/src/components/layout/screen-container';
import { ScreenHeader } from '@/src/components/layout/screen-header';
import { SectionCard } from '@/src/components/layout/section-card';
import { useAsyncResource } from '@/src/hooks/use-async-resource';
import { reportsService } from '@/src/services/reports-service';
import { appIcons } from '@/src/theme/icons';
import { tokens } from '@/src/theme/tokens';
import type {
  DecisionPriority,
  EvidenceSignal,
  PredictiveWatchItem,
  PriorDecisionReviewItem,
  RecommendedNextAction,
  ReportDetail,
  SignalToMonitorNextRun,
} from '@/src/types/report';
import { formatDate } from '@/src/utils/format';
import { showError } from '@/src/utils/errors';

function priorityTone(level?: DecisionPriority['level']) {
  switch (level) {
    case 'immediate':
      return 'danger';
    case 'next':
      return 'warning';
    case 'watch':
      return 'info';
    default:
      return 'neutral';
  }
}

function signalStrengthTone(signal: EvidenceSignal) {
  switch (signal.strength) {
    case 'confirmed':
      return 'success';
    case 'building':
      return 'info';
    case 'early':
      return 'warning';
    default:
      return 'neutral';
  }
}

function actionTone(action: RecommendedNextAction['status']) {
  switch (action) {
    case 'completed':
      return 'success';
    case 'in_progress':
      return 'info';
    case 'deferred':
      return 'warning';
    default:
      return 'neutral';
  }
}

function priorDecisionTone(status: PriorDecisionReviewItem['status']) {
  switch (status) {
    case 'validated':
      return 'success';
    case 'mixed':
      return 'warning';
    case 'reconsider':
      return 'danger';
    default:
      return 'neutral';
  }
}

function SectionFallback({ message }: { message: string }) {
  return <Text style={styles.fallback}>{message}</Text>;
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.metaRow}>
      <Text style={styles.metaLabel}>{label}</Text>
      <Text style={styles.metaValue}>{value}</Text>
    </View>
  );
}

function EvidenceSignalItem({ signal }: { signal: EvidenceSignal }) {
  return (
    <View style={styles.itemCard}>
      <View style={styles.itemHeader}>
        <Text style={styles.itemTitle}>{signal.signal}</Text>
        {signal.strength ? <StatusBadge label={signal.strength} tone={signalStrengthTone(signal)} /> : null}
      </View>
      <Text style={styles.itemBody}>{signal.interpretation}</Text>
      {signal.sourceLabel ? <Text style={styles.itemMeta}>Source: {signal.sourceLabel}</Text> : null}
    </View>
  );
}

function NextActionItem({ action }: { action: RecommendedNextAction }) {
  return (
    <View style={styles.itemCard}>
      <View style={styles.itemHeader}>
        <Text style={styles.itemTitle}>{action.title}</Text>
        {action.status ? <StatusBadge label={action.status.replace('_', ' ')} tone={actionTone(action.status)} /> : null}
      </View>
      <Text style={styles.itemBody}>{action.action}</Text>
      {action.rationale ? <Text style={styles.itemMeta}>{action.rationale}</Text> : null}
      {action.owner || action.dueLabel ? (
        <Text style={styles.itemMeta}>
          {[action.owner ? `Owner: ${action.owner}` : null, action.dueLabel ? `Due: ${action.dueLabel}` : null]
            .filter(Boolean)
            .join(' | ')}
        </Text>
      ) : null}
    </View>
  );
}

function PredictiveWatchItemCard({ item }: { item: PredictiveWatchItem }) {
  return (
    <View style={styles.itemCard}>
      <Text style={styles.itemTitle}>{item.signal}</Text>
      <Text style={styles.itemBody}>{item.implication}</Text>
      {item.watchWindow ? <Text style={styles.itemMeta}>Watch window: {item.watchWindow}</Text> : null}
    </View>
  );
}

function PriorDecisionItem({ item }: { item: PriorDecisionReviewItem }) {
  return (
    <View style={styles.itemCard}>
      <View style={styles.itemHeader}>
        <Text style={styles.itemTitle}>{item.decision}</Text>
        {item.status ? <StatusBadge label={item.status} tone={priorDecisionTone(item.status)} /> : null}
      </View>
      <Text style={styles.itemBody}>{item.outcome}</Text>
      {item.lesson ? <Text style={styles.itemMeta}>Lesson: {item.lesson}</Text> : null}
    </View>
  );
}

function MonitorSignalItem({ item }: { item: SignalToMonitorNextRun }) {
  return (
    <View style={styles.itemCard}>
      <Text style={styles.itemTitle}>{item.signal}</Text>
      <Text style={styles.itemBody}>{item.reason}</Text>
      {(item.threshold || item.cadence) ? (
        <Text style={styles.itemMeta}>
          {[item.threshold ? `Threshold: ${item.threshold}` : null, item.cadence ? `Cadence: ${item.cadence}` : null]
            .filter(Boolean)
            .join(' | ')}
        </Text>
      ) : null}
    </View>
  );
}

function ReportBody({ report }: { report: ReportDetail }) {
  return (
    <>
      <SectionCard
        title="2nd Look"
        description="A calm written operating read for this run, aligned to the same 2nd Look vocabulary used across the web workspace."
      >
        <View style={styles.badgeRow}>
          <StatusBadge label={report.status.replace('_', ' ')} tone={report.status === 'ready' ? 'success' : report.status === 'reviewed' ? 'info' : 'warning'} />
          {report.decisionPriority ? (
            <StatusBadge
              label={report.decisionPriority.label}
              tone={priorityTone(report.decisionPriority.level)}
            />
          ) : null}
        </View>
        {report.summary ? <Text style={styles.sectionBody}>{report.summary}</Text> : null}
        {report.verificationNotes?.length ? (
          <View style={styles.noteBlock}>
            {report.verificationNotes.map((note) => (
              <Text key={note} style={styles.noteText}>
                {note}
              </Text>
            ))}
          </View>
        ) : null}
      </SectionCard>

      <ReportSectionCard
        title="Business Context Snapshot"
        iconName={appIcons.reports.businessContextSnapshot}
        description="Current business context for this run."
      >
        {report.businessContextSnapshot?.summary ? (
          <Text style={styles.sectionBody}>{report.businessContextSnapshot.summary}</Text>
        ) : null}
        {report.businessContextSnapshot?.items.length ? (
          report.businessContextSnapshot.items.map((item) => (
            <View key={item.id} style={styles.snapshotItem}>
              <MetaRow label={item.label} value={item.value} />
              {item.note ? <Text style={styles.itemMeta}>{item.note}</Text> : null}
            </View>
          ))
        ) : (
          <SectionFallback message="Business context snapshot fields are still awaiting confirmed backend parity." />
        )}
      </ReportSectionCard>

      <ReportSectionCard
        title="Primary Constraint"
        iconName={appIcons.reports.primaryConstraint}
        description="The core constraint this run keeps returning to."
      >
        {report.primaryConstraint ? (
          <>
            <Text style={styles.sectionLead}>{report.primaryConstraint.statement}</Text>
            <Text style={styles.sectionBody}>{report.primaryConstraint.whyThis}</Text>
            {report.primaryConstraint.downstreamNoise?.length ? (
              <View style={styles.noteBlock}>
                {report.primaryConstraint.downstreamNoise.map((item) => (
                  <Text key={item} style={styles.noteText}>
                    {item}
                  </Text>
                ))}
              </View>
            ) : null}
          </>
        ) : (
          <SectionFallback message="Primary Constraint is not yet present in the current mobile payload." />
        )}
      </ReportSectionCard>

      <ReportSectionCard
        title="Evidence Signals"
        iconName={appIcons.reports.evidenceSignals}
        description="The grounded signals supporting the current read."
      >
        {report.evidenceSignals.length > 0 ? (
          report.evidenceSignals.map((signal) => <EvidenceSignalItem key={signal.id} signal={signal} />)
        ) : (
          <SectionFallback message="Evidence Signals are not yet present in the current mobile payload." />
        )}
      </ReportSectionCard>

      <ReportSectionCard
        title="Why It Matters Now"
        iconName={appIcons.reports.whyItMattersNow}
        description="Why this read deserves attention in the current operating window."
      >
        {report.whyItMattersNow ? (
          <>
            <Text style={styles.sectionBody}>{report.whyItMattersNow.summary}</Text>
            {report.whyItMattersNow.ownerCost ? <Text style={styles.itemMeta}>Owner cost: {report.whyItMattersNow.ownerCost}</Text> : null}
            {report.whyItMattersNow.urgencyNote ? <Text style={styles.itemMeta}>{report.whyItMattersNow.urgencyNote}</Text> : null}
          </>
        ) : (
          <SectionFallback message="Why It Matters Now is not yet present in the current mobile payload." />
        )}
      </ReportSectionCard>

      <ReportSectionCard
        title="Decision Priority"
        iconName={appIcons.reports.decisionPriority}
        description="What deserves the next decision slot."
      >
        {report.decisionPriority ? (
          <>
            <View style={styles.itemHeader}>
              <Text style={styles.sectionLead}>{report.decisionPriority.label}</Text>
              <StatusBadge label={report.decisionPriority.level} tone={priorityTone(report.decisionPriority.level)} />
            </View>
            <Text style={styles.sectionBody}>{report.decisionPriority.summary}</Text>
            {report.decisionPriority.timeframe ? (
              <Text style={styles.itemMeta}>Time horizon: {report.decisionPriority.timeframe}</Text>
            ) : null}
          </>
        ) : (
          <SectionFallback message="Decision Priority is not yet present in the current mobile payload." />
        )}
      </ReportSectionCard>

      <ReportSectionCard
        title="Recommended Next Actions"
        iconName={appIcons.reports.recommendedNextActions}
        description="The immediate operating moves this run is pointing to."
      >
        {report.recommendedNextActions.length > 0 ? (
          report.recommendedNextActions.map((action) => <NextActionItem action={action} key={action.id} />)
        ) : (
          <SectionFallback message="Recommended Next Actions are not yet present in the current mobile payload." />
        )}
      </ReportSectionCard>

      <ReportSectionCard
        title="Predictive Watchlist"
        iconName={appIcons.reports.predictiveWatchlist}
        description="Signals worth watching as this constraint evolves."
      >
        {report.predictiveWatchlist.length > 0 ? (
          report.predictiveWatchlist.map((item) => <PredictiveWatchItemCard item={item} key={item.id} />)
        ) : (
          <SectionFallback message="Predictive Watchlist is not yet present in the current mobile payload." />
        )}
      </ReportSectionCard>

      <ReportSectionCard
        title="Prior Decision Review"
        iconName={appIcons.reports.priorDecisionReview}
        description="What the prior decision path produced and what it taught."
      >
        {report.priorDecisionReview.length > 0 ? (
          report.priorDecisionReview.map((item) => <PriorDecisionItem item={item} key={item.id} />)
        ) : (
          <SectionFallback message="Prior Decision Review is not yet present in the current mobile payload." />
        )}
      </ReportSectionCard>

      <ReportSectionCard
        title="Signals to Monitor Next Run"
        iconName={appIcons.reports.signalsToMonitorNextRun}
        description="What should be checked when the next run is assembled."
      >
        {report.signalsToMonitorNextRun.length > 0 ? (
          report.signalsToMonitorNextRun.map((item) => <MonitorSignalItem item={item} key={item.id} />)
        ) : (
          <SectionFallback message="Signals to Monitor Next Run are not yet present in the current mobile payload." />
        )}
      </ReportSectionCard>

      {report.downloadUrl ? (
        <View>
          <ActionButton
            label="Open full 2nd Look file"
            onPress={() => {
              void Linking.openURL(report.downloadUrl!);
            }}
          />
        </View>
      ) : null}
    </>
  );
}

export default function ReportDetailScreen() {
  const params = useLocalSearchParams<{ reportId: string }>();
  const reportId = Array.isArray(params.reportId) ? params.reportId[0] : params.reportId;

  const resource = useAsyncResource(async () => {
    if (!reportId) {
      throw new Error('Report ID is missing.');
    }

    return reportsService.getReportDetail(reportId);
  }, reportId);

  return (
    <ScreenContainer refreshing={resource.refreshing} onRefresh={resource.refresh}>
      {resource.loading && !resource.data ? <LoadingState label="Loading 2nd Look" /> : null}
      {resource.error && !resource.data ? (
        <ErrorState description={showError(resource.error)} onAction={resource.refresh} />
      ) : null}

      {resource.data ? (
        <>
          <ScreenHeader
            eyebrow={`${resource.data.reportLabel} | ${resource.data.periodLabel}`}
            title={resource.data.title}
            description={
              resource.data.businessName
                ? `${resource.data.businessName} | Published ${formatDate(resource.data.publishedAt)}`
                : `Published ${formatDate(resource.data.publishedAt)}`
            }
          />
          <ReportBody report={resource.data} />
        </>
      ) : null}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  badgeRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: tokens.spacing.sm,
  },
  sectionLead: {
    color: tokens.colors.ink,
    fontSize: tokens.typography.bodyLarge,
    fontWeight: tokens.typography.weight.bold,
    lineHeight: tokens.typography.lineHeight.body,
  },
  sectionBody: {
    color: tokens.colors.inkSoft,
    fontSize: tokens.typography.body,
    lineHeight: tokens.typography.lineHeight.roomy,
  },
  snapshotItem: {
    gap: 6,
    paddingTop: tokens.spacing.xs,
  },
  metaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: tokens.spacing.md,
  },
  metaLabel: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    fontWeight: tokens.typography.weight.semibold,
  },
  metaValue: {
    flex: 1,
    textAlign: 'right',
    color: tokens.colors.ink,
    fontSize: tokens.typography.detail,
    fontWeight: tokens.typography.weight.semibold,
  },
  noteBlock: {
    gap: 6,
    borderLeftWidth: 2,
    borderLeftColor: tokens.colors.border,
    paddingLeft: tokens.spacing.md,
  },
  noteText: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    lineHeight: tokens.typography.lineHeight.tight,
  },
  itemCard: {
    gap: 8,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.colors.surfaceMuted,
    padding: tokens.spacing.md,
  },
  itemHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: tokens.spacing.md,
  },
  itemTitle: {
    flex: 1,
    color: tokens.colors.ink,
    fontSize: tokens.typography.cardTitle,
    fontWeight: tokens.typography.weight.bold,
    lineHeight: tokens.typography.lineHeight.body,
  },
  itemBody: {
    color: tokens.colors.inkSoft,
    fontSize: tokens.typography.body,
    lineHeight: tokens.typography.lineHeight.body,
  },
  itemMeta: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    lineHeight: tokens.typography.lineHeight.tight,
  },
  fallback: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    lineHeight: tokens.typography.lineHeight.body,
  },
});
