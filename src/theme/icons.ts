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
  reports: {
    secondLook: 'eye-outline',
    businessContextSnapshot: 'layers-outline',
    primaryConstraint: 'funnel-outline',
    evidenceSignals: 'git-network-outline',
    whyItMattersNow: 'flash-outline',
    decisionPriority: 'flag-outline',
    recommendedNextActions: 'checkmark-done-outline',
    predictiveWatchlist: 'pulse-outline',
    priorDecisionReview: 'return-up-back-outline',
    signalsToMonitorNextRun: 'scan-outline',
  },
  status: {
    ready: 'checkmark-circle-outline',
    reviewed: 'document-lock-outline',
    draft: 'create-outline',
  },
} as const satisfies Record<string, Record<string, AppIconName>>;
