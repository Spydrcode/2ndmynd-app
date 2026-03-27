import { StyleSheet, Text, View } from 'react-native';

import { StatusBadge } from '@/src/components/feedback/status-badge';
import { tokens } from '@/src/theme/tokens';
import { formatCurrency, formatDate } from '@/src/utils/format';
import type { BillingSummary } from '@/src/types/billing';

type BillingSummaryCardProps = {
  summary: BillingSummary;
};

function billingTone(status: BillingSummary['status']) {
  switch (status) {
    case 'active':
      return 'success';
    case 'past_due':
      return 'danger';
    case 'attention':
      return 'warning';
    default:
      return 'neutral';
  }
}

export function BillingSummaryCard({ summary }: BillingSummaryCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{summary.planLabel}</Text>
        <StatusBadge label={summary.status.replace('_', ' ')} tone={billingTone(summary.status)} />
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Next renewal</Text>
        <Text style={styles.value}>{formatDate(summary.renewalDate)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Outstanding balance</Text>
        <Text style={styles.value}>{formatCurrency(summary.outstandingBalanceCents)}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Last invoice</Text>
        <Text style={styles.value}>{summary.lastInvoiceStatus ?? 'Not available'}</Text>
      </View>
      <View style={styles.row}>
        <Text style={styles.label}>Billing contact</Text>
        <Text style={styles.value}>{summary.contactEmail ?? 'Not available'}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: tokens.spacing.md,
    padding: tokens.spacing.lg,
    borderRadius: tokens.radius.lg,
    backgroundColor: tokens.colors.surfaceMuted,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: tokens.spacing.md,
  },
  title: {
    flex: 1,
    fontSize: tokens.typography.section,
    color: tokens.colors.ink,
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: tokens.spacing.lg,
  },
  label: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
  },
  value: {
    flexShrink: 1,
    color: tokens.colors.inkSoft,
    fontSize: tokens.typography.detail,
    fontWeight: '600',
    textAlign: 'right',
  },
});
