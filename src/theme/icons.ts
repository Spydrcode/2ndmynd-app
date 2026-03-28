import { Ionicons } from '@expo/vector-icons';

export type AppIconName = keyof typeof Ionicons.glyphMap;

export const appIcons = {
  navigation: {
    home: 'home-outline',
    reports: 'eye-outline',
    alerts: 'notifications-outline',
    uploads: 'cloud-upload-outline',
    settings: 'settings-outline',
  },
  portal: {
    support: 'chatbox-ellipses-outline',
    billing: 'card-outline',
  },
  // Canonical 2nd Look section icons — aligned to SecondLookOwnerReportV1 section order:
  // hero → executive_summary → pressure_next → causes_of_drag → first_fix → verification → cta
  reports: {
    secondLook: 'eye-outline',
    hero: 'eye-outline',
    executiveSummary: 'document-text-outline',
    pressureNext: 'pulse-outline',
    causesOfDrag: 'funnel-outline',
    firstFix: 'checkmark-circle-outline',
    verification: 'shield-checkmark-outline',
    cta: 'arrow-forward-circle-outline',
  },
  status: {
    ready: 'checkmark-circle-outline',
    reviewed: 'document-lock-outline',
    draft: 'create-outline',
  },
} as const satisfies Record<string, Record<string, AppIconName>>;
