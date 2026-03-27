import { PropsWithChildren } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { tokens } from '@/src/theme/tokens';

type SectionCardProps = PropsWithChildren<{
  title: string;
  description?: string;
  actionLabel?: string;
  onActionPress?: () => void;
}>;

export function SectionCard({
  title,
  description,
  actionLabel,
  onActionPress,
  children,
}: SectionCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.headerText}>
          <Text style={styles.title}>{title}</Text>
          {description ? <Text style={styles.description}>{description}</Text> : null}
        </View>
        {actionLabel && onActionPress ? (
          <Pressable onPress={onActionPress}>
            <Text style={styles.action}>{actionLabel}</Text>
          </Pressable>
        ) : null}
      </View>
      <View style={styles.body}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: tokens.radius.lg,
    backgroundColor: tokens.colors.surface,
    padding: tokens.spacing.lg,
    gap: tokens.spacing.md,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    ...tokens.shadow,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: tokens.spacing.md,
  },
  headerText: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: tokens.typography.section,
    color: tokens.colors.ink,
    fontWeight: '700',
  },
  description: {
    fontSize: tokens.typography.detail,
    color: tokens.colors.muted,
    lineHeight: 20,
  },
  action: {
    fontSize: tokens.typography.detail,
    color: tokens.colors.accent,
    fontWeight: '700',
  },
  body: {
    gap: tokens.spacing.md,
  },
});
