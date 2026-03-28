import { Platform } from 'react-native';

import { colors } from '@/src/theme/colors';
import { radius } from '@/src/theme/radius';
import { spacing } from '@/src/theme/spacing';
import { typography } from '@/src/theme/typography';

export const tokens = {
  colors,
  spacing,
  radius,
  typography,
  shadow: Platform.select({
    ios: {
      shadowColor: colors.brand.mossDeep,
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.08,
      shadowRadius: 18,
    },
    android: {
      elevation: 2,
    },
    default: {},
  }),
} as const;

export type BannerTone = 'info' | 'success' | 'warning' | 'danger';
export type StatusTone = 'neutral' | 'info' | 'success' | 'warning' | 'danger';

export function getToneColors(tone: StatusTone | BannerTone) {
  switch (tone) {
    case 'success':
      return {
        background: tokens.colors.statusBackground.success,
        foreground: tokens.colors.semantic.success,
      };
    case 'warning':
      return {
        background: tokens.colors.statusBackground.warning,
        foreground: tokens.colors.semantic.warning,
      };
    case 'danger':
      return {
        background: tokens.colors.statusBackground.danger,
        foreground: tokens.colors.semantic.danger,
      };
    case 'info':
      return {
        background: tokens.colors.statusBackground.info,
        foreground: tokens.colors.semantic.info,
      };
    default:
      return {
        background: tokens.colors.statusBackground.neutral,
        foreground: tokens.colors.semantic.neutral,
      };
  }
}
