import { apiClient } from '@/src/services/api-client';
import type { CreateUploadInput, UploadSummary } from '@/src/types/upload';

// TODO: Confirm upload endpoints, multipart field names, and accepted MIME types.
const uploadsEndpoints = {
  list: '/api/client/uploads',
  create: '/api/client/uploads',
} as const;

export const uploadsService = {
  async listUploads(limit?: number) {
    const suffix = typeof limit === 'number' ? `?limit=${limit}` : '';

    return apiClient.request<UploadSummary[]>(`${uploadsEndpoints.list}${suffix}`);
  },

  async createUpload(input: CreateUploadInput) {
    const formData = new FormData();

    formData.append('file', {
      uri: input.uri,
      name: input.name,
      type: input.mimeType ?? 'application/octet-stream',
    } as never);

    if (input.description?.trim()) {
      formData.append('description', input.description.trim());
    }

    return apiClient.upload<UploadSummary>(uploadsEndpoints.create, formData);
  },
};
