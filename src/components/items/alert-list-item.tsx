import { StyleSheet, Text, View } from 'react-native';

import { StatusBadge } from '@/src/components/feedback/status-badge';
import { tokens } from '@/src/theme/tokens';
import { formatDate } from '@/src/utils/format';
import type { ClientAlert } from '@/src/types/alert';

type AlertListItemProps = {
  alert: ClientAlert;
};

function alertTone(level: ClientAlert['level']) {
  switch (level) {
    case 'critical':
      return 'danger';
    case 'warning':
      return 'warning';
    default:
      return 'info';
  }
}

export function AlertListItem({ alert }: AlertListItemProps) {
  return (
    <View style={styles.item}>
      <View style={styles.header}>
        <Text style={styles.title}>{alert.title}</Text>
        <StatusBadge label={alert.level} tone={alertTone(alert.level)} />
      </View>
      <Text style={styles.message}>{alert.message}</Text>
      <Text style={styles.meta}>{formatDate(alert.createdAt)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    gap: 8,
    paddingVertical: tokens.spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: tokens.colors.border,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: tokens.spacing.md,
  },
  title: {
    flex: 1,
    fontSize: tokens.typography.cardTitle,
    fontWeight: '700',
    color: tokens.colors.ink,
  },
  message: {
    color: tokens.colors.inkSoft,
    lineHeight: 21,
  },
  meta: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
  },
});
