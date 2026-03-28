import { Pressable, StyleSheet, Text, View } from 'react-native';

import { StatusBadge } from '@/src/components/feedback/status-badge';
import { tokens } from '@/src/theme/tokens';
import type { ReportSummary } from '@/src/types/report';
import { formatDate } from '@/src/utils/format';

type ReportListItemProps = {
  report: ReportSummary;
  onPress: () => void;
};

function statusTone(status: ReportSummary['status']) {
  switch (status) {
    case 'ready':
      return 'success';
    case 'delivered':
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
          {'2nd Look'}
          {report.business_name ? ` | ${report.business_name}` : null}
          {' | '}
          {formatDate(report.created_at)}
        </Text>
        {report.summary ? (
          <Text style={styles.summary}>{report.summary}</Text>
        ) : null}
      </View>
      <StatusBadge label={report.status} tone={statusTone(report.status)} />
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
  summary: {
    color: tokens.colors.inkSoft,
    fontSize: tokens.typography.detail,
    lineHeight: tokens.typography.lineHeight.tight,
  },
});
