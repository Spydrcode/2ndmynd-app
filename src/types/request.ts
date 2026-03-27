export type SupportRequestStatus = 'open' | 'in_progress' | 'resolved';

export type SupportRequest = {
  id: string;
  subject: string;
  messagePreview?: string | null;
  status: SupportRequestStatus;
  createdAt: string;
};

export type CreateSupportRequestInput = {
  subject: string;
  message: string;
};
