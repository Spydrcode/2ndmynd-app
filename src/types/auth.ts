import type { OrgSummary } from '@/src/types/org';

export type UserSummary = {
  id: string;
  email: string;
  firstName?: string | null;
  lastName?: string | null;
  role?: string | null;
};

export type SessionSnapshot = {
  accessToken: string;
  refreshToken?: string | null;
  user: UserSummary;
  orgs: OrgSummary[];
  activeOrgId: string;
};

export type SignInInput = {
  email: string;
  password: string;
};

export type SessionResponse = {
  session: SessionSnapshot;
};
