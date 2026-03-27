import { DefaultTheme } from '@react-navigation/native';

import { tokens } from '@/src/theme/tokens';

export const navigationTheme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: tokens.colors.accent,
    background: tokens.colors.background,
    card: tokens.colors.surface,
    text: tokens.colors.ink,
    border: tokens.colors.border,
    notification: tokens.colors.warning,
  },
};
