import { StyleSheet, Text, View } from 'react-native';

import { tokens } from '@/src/theme/tokens';

type ScreenHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export function ScreenHeader({ eyebrow, title, description }: ScreenHeaderProps) {
  return (
    <View style={styles.container}>
      {eyebrow ? <Text style={styles.eyebrow}>{eyebrow}</Text> : null}
      <Text style={styles.title}>{title}</Text>
      {description ? <Text style={styles.description}>{description}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    gap: 8,
  },
  eyebrow: {
    fontSize: tokens.typography.eyebrow,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    color: tokens.colors.muted,
  },
  title: {
    fontSize: tokens.typography.title,
    color: tokens.colors.ink,
    fontWeight: '700',
  },
  description: {
    fontSize: tokens.typography.body,
    lineHeight: 24,
    color: tokens.colors.inkSoft,
  },
});
