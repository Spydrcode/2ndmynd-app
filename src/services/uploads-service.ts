import { backendPaths } from '@/src/config/backend-contract';
import { apiClient } from '@/src/services/api-client';
import type { CreateUploadInput, UploadSummary } from '@/src/types/upload';

// TODO(contract): Verify backendContract.endpoints.uploads, especially multipart field names and file constraints.

export const uploadsService = {
  async listUploads(limit?: number) {
    const suffix = typeof limit === 'number' ? `?limit=${limit}` : '';

    return apiClient.request<UploadSummary[]>(`${backendPaths.uploads.list}${suffix}`);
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

    return apiClient.upload<UploadSummary>(backendPaths.uploads.create, formData);
  },
};
