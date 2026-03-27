import { Platform } from 'react-native';

export const tokens = {
  colors: {
    background: '#f4f1ea',
    surface: '#fbf8f3',
    surfaceMuted: '#f0e8dc',
    border: '#d7d0c4',
    ink: '#22302a',
    inkSoft: '#43524b',
    muted: '#67736c',
    accent: '#31483d',
    accentSoft: '#d9e4dd',
    success: '#4d6953',
    warning: '#9a6d30',
    danger: '#8a463f',
    info: '#5a6e78',
    white: '#ffffff',
  },
  spacing: {
    xs: 8,
    sm: 12,
    md: 16,
    lg: 20,
    xl: 24,
    xxl: 32,
  },
  radius: {
    sm: 12,
    md: 18,
    lg: 24,
  },
  typography: {
    eyebrow: 12,
    body: 16,
    detail: 14,
    title: 28,
    section: 20,
    cardTitle: 17,
  },
  shadow: Platform.select({
    ios: {
      shadowColor: '#1f2823',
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
      return { background: '#e0ebe2', foreground: tokens.colors.success };
    case 'warning':
      return { background: '#f1e5d4', foreground: tokens.colors.warning };
    case 'danger':
      return { background: '#f0ddda', foreground: tokens.colors.danger };
    case 'info':
      return { background: '#dde5e9', foreground: tokens.colors.info };
    default:
      return { background: tokens.colors.surfaceMuted, foreground: tokens.colors.inkSoft };
  }
}
