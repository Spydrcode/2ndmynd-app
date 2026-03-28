export const brandColors = {
  canvas: '#f4f0e8',
  parchment: '#fbf7f1',
  parchmentMuted: '#f0e7da',
  moss: '#31483d',
  mossDeep: '#223129',
  mossSoft: '#d9e4dd',
  clay: '#d7cec1',
  slate: '#66736c',
  ink: '#22302a',
  inkSoft: '#42514a',
  white: '#ffffff',
} as const;

export const semanticColors = {
  success: '#4d6a53',
  warning: '#93672f',
  danger: '#8a473f',
  info: '#5a6f79',
  neutral: '#66736c',
} as const;

export const colors = {
  brand: brandColors,
  semantic: semanticColors,
  success: semanticColors.success,
  warning: semanticColors.warning,
  danger: semanticColors.danger,
  info: semanticColors.info,
  neutral: semanticColors.neutral,
  background: brandColors.canvas,
  surface: brandColors.parchment,
  surfaceMuted: brandColors.parchmentMuted,
  border: brandColors.clay,
  ink: brandColors.ink,
  inkSoft: brandColors.inkSoft,
  muted: brandColors.slate,
  accent: brandColors.moss,
  accentSoft: brandColors.mossSoft,
  white: brandColors.white,
  statusBackground: {
    success: '#e0ebe2',
    warning: '#f1e5d4',
    danger: '#f0ddda',
    info: '#dde5e9',
    neutral: '#ece5db',
  },
} as const;
