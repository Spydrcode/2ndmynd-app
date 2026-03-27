export type UploadStatus = 'queued' | 'received' | 'processing' | 'rejected';

export type UploadSummary = {
  id: string;
  fileName: string;
  description?: string | null;
  createdAt: string;
  status: UploadStatus;
  note?: string | null;
};

export type CreateUploadInput = {
  uri: string;
  name: string;
  mimeType?: string | null;
  size?: number | null;
  description?: string;
};
