import { ActivityIndicator, Pressable, StyleProp, StyleSheet, Text, ViewStyle } from 'react-native';

import { tokens } from '@/src/theme/tokens';

type ActionButtonProps = {
  label: string;
  onPress: () => void | Promise<void>;
  disabled?: boolean;
  loading?: boolean;
  secondary?: boolean;
  style?: StyleProp<ViewStyle>;
};

export function ActionButton({
  label,
  onPress,
  disabled = false,
  loading = false,
  secondary = false,
  style,
}: ActionButtonProps) {
  const isDisabled = disabled || loading;

  return (
    <Pressable
      disabled={isDisabled}
      onPress={() => void onPress()}
      style={({ pressed }) => [
        styles.button,
        secondary ? styles.secondaryButton : styles.primaryButton,
        isDisabled && styles.disabled,
        pressed && !isDisabled ? styles.pressed : null,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={secondary ? tokens.colors.accent : tokens.colors.white} />
      ) : (
        <Text style={[styles.label, secondary ? styles.secondaryLabel : styles.primaryLabel]}>
          {label}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 52,
    borderRadius: tokens.radius.md,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: tokens.spacing.lg,
  },
  primaryButton: {
    backgroundColor: tokens.colors.accent,
  },
  secondaryButton: {
    backgroundColor: tokens.colors.surface,
    borderWidth: 1,
    borderColor: tokens.colors.border,
  },
  primaryLabel: {
    color: tokens.colors.white,
  },
  secondaryLabel: {
    color: tokens.colors.accent,
  },
  label: {
    fontSize: tokens.typography.body,
    fontWeight: '700',
  },
  disabled: {
    opacity: 0.56,
  },
  pressed: {
    opacity: 0.9,
  },
});
