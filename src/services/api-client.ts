import { env } from '@/src/config/env';

type SessionHeaders = {
  accessToken?: string | null;
  orgId?: string | null;
};

type ParseMode = 'json' | 'text' | 'none';

let resolveSessionHeaders = (): SessionHeaders => ({});

export class ApiError extends Error {
  status?: number;
  isNetworkError?: boolean;

  constructor(message: string, options?: { status?: number; isNetworkError?: boolean }) {
    super(message);
    this.name = 'ApiError';
    this.status = options?.status;
    this.isNetworkError = options?.isNetworkError;
  }
}

export function configureApiClient(resolver: () => SessionHeaders) {
  resolveSessionHeaders = resolver;
}

class ApiClient {
  async request<T>(path: string, options?: RequestInit & { parseAs?: ParseMode }) {
    if (!env.hasApiBaseUrl) {
      throw new ApiError('API base URL is not configured. Set EXPO_PUBLIC_API_BASE_URL first.');
    }

    const { accessToken, orgId } = resolveSessionHeaders();
    const response = await this.perform(path, {
      ...options,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...(orgId ? { 'X-Org-Id': orgId } : {}),
        ...(options?.headers ?? {}),
      },
    });

    return this.parseResponse<T>(response, options?.parseAs ?? 'json');
  }

  async upload<T>(path: string, body: FormData, options?: Omit<RequestInit, 'body'>) {
    if (!env.hasApiBaseUrl) {
      throw new ApiError('API base URL is not configured. Set EXPO_PUBLIC_API_BASE_URL first.');
    }

    const { accessToken, orgId } = resolveSessionHeaders();
    const response = await this.perform(path, {
      ...options,
      method: options?.method ?? 'POST',
      body,
      headers: {
        Accept: 'application/json',
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...(orgId ? { 'X-Org-Id': orgId } : {}),
        ...(options?.headers ?? {}),
      },
    });

    return this.parseResponse<T>(response, 'json');
  }

  private async perform(path: string, options?: RequestInit) {
    const url = `${env.apiBaseUrl}${path}`;

    try {
      const response = await fetch(url, options);

      if (!response.ok) {
        const message = await getErrorMessage(response);
        throw new ApiError(message, { status: response.status });
      }

      return response;
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }

      throw new ApiError('Unable to reach the service. Check your connection and try again.', {
        isNetworkError: true,
      });
    }
  }

  private async parseResponse<T>(response: Response, mode: ParseMode) {
    if (mode === 'none' || response.status === 204) {
      return undefined as T;
    }

    if (mode === 'text') {
      return (await response.text()) as T;
    }

    const contentType = response.headers.get('content-type') ?? '';

    if (!contentType.includes('application/json')) {
      throw new ApiError('The service returned an unexpected response format.');
    }

    return (await response.json()) as T;
  }
}

async function getErrorMessage(response: Response) {
  const contentType = response.headers.get('content-type') ?? '';

  if (contentType.includes('application/json')) {
    const payload = (await response.json().catch(() => null)) as
      | { message?: string; error?: string }
      | null;

    return payload?.message ?? payload?.error ?? 'The request could not be completed.';
  }

  return (await response.text().catch(() => 'The request could not be completed.')) || 'The request could not be completed.';
}

export const apiClient = new ApiClient();
