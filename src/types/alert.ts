export type AlertLevel = 'info' | 'warning' | 'critical';

export type ClientAlert = {
  id: string;
  title: string;
  message: string;
  level: AlertLevel;
  createdAt: string;
  readAt?: string | null;
};
