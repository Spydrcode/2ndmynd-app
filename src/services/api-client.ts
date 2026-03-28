import { env } from '@/src/config/env';
import { AUTH_HEADER_NAME, AUTH_SCHEME, ORG_HEADER_NAME } from '@/src/config/backend-contract';

type RequestContext = {
  accessToken?: string | null;
  orgId?: string | null;
};

type ParseMode = 'json' | 'text' | 'none';

let resolveRequestContext = (): RequestContext => ({});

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

export function configureApiClient(resolver: () => RequestContext) {
  resolveRequestContext = resolver;
}

class ApiClient {
  async request<T>(path: string, options?: RequestInit & { parseAs?: ParseMode }) {
    if (!env.hasApiBaseUrl) {
      throw new ApiError('API base URL is not configured. Set EXPO_PUBLIC_API_BASE_URL first.');
    }

    const { accessToken, orgId } = resolveRequestContext();
    const response = await this.perform(path, {
      ...options,
      headers: this.buildHeaders({
        accessToken,
        orgId,
        includeJsonContentType: true,
        inputHeaders: options?.headers,
      }),
    });

    return this.parseResponse<T>(response, options?.parseAs ?? 'json');
  }

  async upload<T>(path: string, body: FormData, options?: Omit<RequestInit, 'body'>) {
    if (!env.hasApiBaseUrl) {
      throw new ApiError('API base URL is not configured. Set EXPO_PUBLIC_API_BASE_URL first.');
    }

    const { accessToken, orgId } = resolveRequestContext();
    const response = await this.perform(path, {
      ...options,
      method: options?.method ?? 'POST',
      body,
      headers: this.buildHeaders({
        accessToken,
        orgId,
        includeJsonContentType: false,
        inputHeaders: options?.headers,
      }),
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

  private buildHeaders({
    accessToken,
    orgId,
    includeJsonContentType,
    inputHeaders,
  }: {
    accessToken?: string | null;
    orgId?: string | null;
    includeJsonContentType: boolean;
    inputHeaders?: HeadersInit;
  }) {
    const headers = new Headers(inputHeaders);

    if (!headers.has('Accept')) {
      headers.set('Accept', 'application/json');
    }

    if (includeJsonContentType && !headers.has('Content-Type')) {
      headers.set('Content-Type', 'application/json');
    }

    if (accessToken) {
      headers.set(AUTH_HEADER_NAME, `${AUTH_SCHEME} ${accessToken}`);
    }

    if (orgId) {
      headers.set(ORG_HEADER_NAME, orgId);
    }

    return headers;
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
