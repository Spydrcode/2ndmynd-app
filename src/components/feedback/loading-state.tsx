import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';

import { tokens } from '@/src/theme/tokens';

type LoadingStateProps = {
  label?: string;
  fullScreen?: boolean;
  color?: string;
};

export function LoadingState({
  label = 'Loading',
  fullScreen = false,
  color = tokens.colors.accent,
}: LoadingStateProps) {
  return (
    <View style={[styles.container, fullScreen ? styles.fullScreen : null]}>
      <ActivityIndicator color={color} />
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: tokens.spacing.sm,
    paddingVertical: tokens.spacing.xl,
  },
  fullScreen: {
    flex: 1,
    backgroundColor: tokens.colors.background,
  },
  label: {
    color: tokens.colors.inkSoft,
    fontSize: tokens.typography.body,
  },
});
