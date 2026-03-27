import { StyleSheet, Text, View } from 'react-native';

import { tokens } from '@/src/theme/tokens';
import { ActionButton } from '@/src/components/forms/action-button';

type EmptyStateProps = {
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function EmptyState({ title, description, actionLabel, onAction }: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {actionLabel && onAction ? (
        <ActionButton label={actionLabel} onPress={onAction} secondary style={styles.button} />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: tokens.spacing.lg,
    gap: tokens.spacing.sm,
  },
  title: {
    fontSize: tokens.typography.cardTitle,
    color: tokens.colors.ink,
    fontWeight: '700',
  },
  description: {
    fontSize: tokens.typography.body,
    color: tokens.colors.muted,
    lineHeight: 22,
  },
  button: {
    alignSelf: 'flex-start',
    marginTop: tokens.spacing.sm,
  },
});
