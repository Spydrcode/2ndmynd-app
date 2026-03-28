/**
 * VerificationBlock — canonical "verification" section of a SecondLookOwnerReportV1.
 * Section heading: "What we would verify in a deeper analysis"
 */
import { StyleSheet, Text, View } from 'react-native';

import { ReportSectionCard } from '@/src/components/cards/report-section-card';
import { StatusBadge } from '@/src/components/feedback/status-badge';
import { appIcons } from '@/src/theme/icons';
import { tokens } from '@/src/theme/tokens';
import type { SecondLookVerificationItem, SecondLookVerificationSection } from '@/src/types/report';

type Props = {
  section: SecondLookVerificationSection;
};

export function VerificationBlock({ section }: Props) {
  return (
    <ReportSectionCard
      title="What we would verify in a deeper analysis"
      iconName={appIcons.reports.verification}
      description="Explicit assumptions, missing inputs, and confidence limits for this run."
    >
      {section.items.length > 0 ? (
        section.items.map((item) => <VerificationItemCard key={item.id} item={item} />)
      ) : (
        <Text style={styles.fallback}>
          {section.fallback_note ??
            'No explicit verification items were retained for this run.'}
        </Text>
      )}
    </ReportSectionCard>
  );
}

function VerificationItemCard({ item }: { item: SecondLookVerificationItem }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.gap}>{item.assumption_or_gap}</Text>
        <StatusBadge label={item.label} tone="neutral" />
      </View>
      <DetailRow label="Why it matters" value={item.why_it_matters} />
      <DetailRow label="What would verify" value={item.what_would_verify} />
    </View>
  );
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 8,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.colors.surfaceMuted,
    padding: tokens.spacing.md,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: tokens.spacing.sm,
  },
  gap: {
    flex: 1,
    color: tokens.colors.ink,
    fontSize: tokens.typography.body,
    fontWeight: tokens.typography.weight.bold,
    lineHeight: tokens.typography.lineHeight.body,
  },
  detailRow: {
    gap: 2,
  },
  detailLabel: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    fontWeight: tokens.typography.weight.semibold,
  },
  detailValue: {
    color: tokens.colors.inkSoft,
    fontSize: tokens.typography.detail,
    lineHeight: tokens.typography.lineHeight.tight,
  },
  fallback: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    lineHeight: tokens.typography.lineHeight.body,
  },
});
