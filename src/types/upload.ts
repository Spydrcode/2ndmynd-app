// ── Raw shape from workspace uploads table ────────────────────────────────────
// Returned by GET/POST /api/client-uploads.
// Mobile normalizes this into UploadSummary before use.
export type RawClientUpload = {
  id: string;
  org_id: string;
  uploaded_by?: string | null;
  type?: string | null;
  kind?: string | null;
  storage_path?: string | null;
  meta?: {
    filename?: string | null;
    size?: number | null;
    contentType?: string | null;
  } | null;
  created_at: string;
};

// ── Normalized mobile view ────────────────────────────────────────────────────
// 'received' covers all workspace states — uploads table has no status column.
export type UploadStatus = "received";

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
