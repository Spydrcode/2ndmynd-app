import { StyleSheet, Text, TextInput, TextInputProps, View } from 'react-native';

import { tokens } from '@/src/theme/tokens';

type TextFieldProps = TextInputProps & {
  label: string;
  error?: string;
  multiline?: boolean;
};

export function TextField({ label, error, multiline = false, style, ...props }: TextFieldProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        placeholderTextColor={tokens.colors.muted}
        style={[styles.input, multiline ? styles.multiline : null, style]}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        {...props}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  label: {
    color: tokens.colors.inkSoft,
    fontSize: tokens.typography.detail,
    fontWeight: '600',
  },
  input: {
    minHeight: 52,
    borderRadius: tokens.radius.md,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    backgroundColor: tokens.colors.surface,
    paddingHorizontal: tokens.spacing.md,
    color: tokens.colors.ink,
    fontSize: tokens.typography.body,
  },
  multiline: {
    minHeight: 140,
    paddingTop: tokens.spacing.md,
  },
  error: {
    color: tokens.colors.danger,
    fontSize: tokens.typography.detail,
  },
});
