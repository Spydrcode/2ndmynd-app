import { Pressable, StyleSheet, Text, View } from 'react-native';

import { StatusBadge } from '@/src/components/feedback/status-badge';
import { tokens } from '@/src/theme/tokens';
import { formatDate } from '@/src/utils/format';
import type { ReportSummary } from '@/src/types/report';

type ReportListItemProps = {
  report: ReportSummary;
  onPress: () => void;
};

function reportTone(status: ReportSummary['status']) {
  switch (status) {
    case 'ready':
      return 'success';
    case 'reviewed':
      return 'info';
    default:
      return 'warning';
  }
}

export function ReportListItem({ report, onPress }: ReportListItemProps) {
  return (
    <Pressable onPress={onPress} style={styles.item}>
      <View style={styles.content}>
        <Text style={styles.title}>{report.title}</Text>
        <Text style={styles.meta}>
          {report.reportLabel} | {report.periodLabel} | {formatDate(report.publishedAt)}
        </Text>
        {report.primaryConstraintLabel ? (
          <Text style={styles.detailLine}>Primary Constraint: {report.primaryConstraintLabel}</Text>
        ) : null}
        {report.decisionPriorityLabel ? (
          <Text style={styles.detailLine}>Decision Priority: {report.decisionPriorityLabel}</Text>
        ) : null}
        {report.whyItMattersNowPreview ? (
          <Text style={styles.summary}>{report.whyItMattersNowPreview}</Text>
        ) : report.summary ? (
          <Text style={styles.summary}>{report.summary}</Text>
        ) : null}
      </View>
      <StatusBadge label={report.status.replace('_', ' ')} tone={reportTone(report.status)} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  item: {
    gap: tokens.spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: tokens.colors.border,
    paddingVertical: tokens.spacing.md,
  },
  content: {
    gap: 6,
  },
  title: {
    fontSize: tokens.typography.cardTitle,
    color: tokens.colors.ink,
    fontWeight: tokens.typography.weight.bold,
  },
  meta: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
  },
  detailLine: {
    color: tokens.colors.ink,
    fontSize: tokens.typography.detail,
    fontWeight: tokens.typography.weight.semibold,
    lineHeight: tokens.typography.lineHeight.tight,
  },
  summary: {
    color: tokens.colors.inkSoft,
    fontSize: tokens.typography.detail,
    lineHeight: tokens.typography.lineHeight.tight,
  },
});
