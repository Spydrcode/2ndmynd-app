import { StyleSheet, Text, View } from 'react-native';

import { StatusBadge } from '@/src/components/feedback/status-badge';
import { tokens } from '@/src/theme/tokens';
import type { UploadSummary } from '@/src/types/upload';
import { formatDate } from '@/src/utils/format';

type UploadListItemProps = {
  upload: UploadSummary;
};

function uploadTone(_status: UploadSummary['status']) {
  // All workspace uploads are 'received' — no processing pipeline on the client side.
  return 'success' as const;
}

export function UploadListItem({ upload }: UploadListItemProps) {
  return (
    <View style={styles.item}>
      <View style={styles.header}>
        <Text style={styles.title}>{upload.fileName}</Text>
        <StatusBadge label={upload.status.replace('_', ' ')} tone={uploadTone(upload.status)} />
      </View>
      <Text style={styles.meta}>{formatDate(upload.createdAt)}</Text>
      {upload.description ? <Text style={styles.description}>{upload.description}</Text> : null}
      {upload.note ? <Text style={styles.note}>{upload.note}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  item: {
    gap: 6,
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
    color: tokens.colors.ink,
    fontWeight: '700',
  },
  meta: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
  },
  description: {
    color: tokens.colors.inkSoft,
  },
  note: {
    color: tokens.colors.warning,
    fontSize: tokens.typography.detail,
  },
});
