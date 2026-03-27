const rawApiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL?.trim() ?? '';

export const env = {
  apiBaseUrl: rawApiBaseUrl.replace(/\/$/, ''),
  hasApiBaseUrl: rawApiBaseUrl.length > 0,
} as const;
