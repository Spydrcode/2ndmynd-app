import { StyleSheet, Text, View } from 'react-native';

import { ActionButton } from '@/src/components/forms/action-button';
import { tokens } from '@/src/theme/tokens';

type ErrorStateProps = {
  title?: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
};

export function ErrorState({
  title = 'Something needs attention',
  description,
  actionLabel = 'Try again',
  onAction,
}: ErrorStateProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {onAction ? <ActionButton label={actionLabel} onPress={onAction} secondary style={styles.button} /> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: tokens.spacing.sm,
    paddingVertical: tokens.spacing.md,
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
