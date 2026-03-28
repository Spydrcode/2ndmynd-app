import { PropsWithChildren } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { AppIcon } from '@/src/components/ui/app-icon';
import type { AppIconName } from '@/src/theme/icons';
import { tokens } from '@/src/theme/tokens';

type ReportSectionCardProps = PropsWithChildren<{
  title: string;
  iconName: AppIconName;
  description?: string;
}>;

export function ReportSectionCard({
  title,
  iconName,
  description,
  children,
}: ReportSectionCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.iconWrap}>
          <AppIcon color={tokens.colors.accent} name={iconName} size={18} />
        </View>
        <View style={styles.headerText}>
          <Text style={styles.title}>{title}</Text>
          {description ? <Text style={styles.description}>{description}</Text> : null}
        </View>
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
    gap: tokens.spacing.md,
  },
  iconWrap: {
    width: 34,
    height: 34,
    borderRadius: tokens.radius.pill,
    backgroundColor: tokens.colors.accentSoft,
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerText: {
    flex: 1,
    gap: 4,
  },
  title: {
    fontSize: tokens.typography.section,
    color: tokens.colors.ink,
    fontWeight: tokens.typography.weight.bold,
  },
  description: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
    lineHeight: tokens.typography.lineHeight.tight,
  },
  body: {
    gap: tokens.spacing.md,
  },
});
