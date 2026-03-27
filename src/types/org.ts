export type OrgStatus = 'active' | 'attention' | 'paused';

export type OrgSummary = {
  id: string;
  name: string;
  slug?: string | null;
  status?: OrgStatus;
};

export type CurrentOrgProfile = {
  id: string;
  name: string;
  slug?: string | null;
  primaryContactName?: string | null;
  primaryContactEmail?: string | null;
  relationshipStatus?: OrgStatus;
  nextStep?: string | null;
  supportEmail?: string | null;
  supportResponseWindow?: string | null;
};
