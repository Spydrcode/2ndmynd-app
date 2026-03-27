import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useBanner } from '@/src/hooks/use-banner';
import { getToneColors, tokens } from '@/src/theme/tokens';

export function BannerHost() {
  const insets = useSafeAreaInsets();
  const { banner } = useBanner();

  if (!banner) {
    return null;
  }

  const colors = getToneColors(banner.tone);

  return (
    <View style={[styles.wrapper, { top: insets.top + 12 }]}>
      <View style={[styles.banner, { backgroundColor: colors.background }]}>
        <Text style={[styles.message, { color: colors.foreground }]}>{banner.message}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    position: 'absolute',
    left: 16,
    right: 16,
    zIndex: 50,
  },
  banner: {
    borderRadius: tokens.radius.md,
    paddingHorizontal: tokens.spacing.md,
    paddingVertical: tokens.spacing.sm,
    borderWidth: 1,
    borderColor: 'rgba(0, 0, 0, 0.06)',
  },
  message: {
    fontSize: tokens.typography.detail,
    fontWeight: '600',
  },
});
