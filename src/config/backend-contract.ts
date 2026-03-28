import type { ClientAlert } from '@/src/types/alert';
import type { SessionResponse, SignInInput } from '@/src/types/auth';
import type { BillingSummary } from '@/src/types/billing';
import type { CurrentOrgProfile } from '@/src/types/org';
import type { ReportDetailResponse, ReportSummary, SecondLookOwnerReportV1 } from '@/src/types/report';
import type { CreateSupportRequestInput, SupportRequest } from '@/src/types/request';
import type { CreateUploadInput, UploadSummary } from '@/src/types/upload';

type ContractMethod = 'GET' | 'POST';
type AuthMode = 'none' | 'bearer';
type OrgScope = 'none' | 'required';
type VerificationState = 'verified' | 'assumed';

type EndpointContract<RequestShape, ResponseShape> = {
  method: ContractMethod;
  path: string;
  auth: AuthMode;
  orgScope: OrgScope;
  verification: VerificationState;
  requestShape: RequestShape;
  responseShape: ResponseShape;
  notes: string[];
};

type NoRequest = { body: 'none'; query?: string[] };

export const AUTH_HEADER_NAME = 'Authorization' as const;
export const AUTH_SCHEME = 'Bearer' as const;

// TODO(contract): Confirm the exact org/workspace header name expected by the main backend.
export const ORG_HEADER_NAME = 'X-Org-Id' as const;

export const backendContract = {
  auth: {
    sessionStore: 'SecureStore key: 2ndmynd.session',
    transport: `${AUTH_HEADER_NAME}: ${AUTH_SCHEME} <accessToken>`,
    refreshBehavior:
      'The mobile client stores accessToken and optional refreshToken, but no refresh endpoint has been confirmed yet.',
    orgRouting: `${ORG_HEADER_NAME}: <activeOrgId> on every org-scoped request`,
    notes: [
      'TODO(contract): Confirm whether /api/auth/session issues both access and refresh tokens.',
      'TODO(contract): Confirm whether the backend expects the org header on session refresh/read requests.',
      'TODO(contract): Confirm whether there is a server-side sign-out or token revocation endpoint.',
    ],
  },
  endpoints: {
    auth: {
      signIn: {
        method: 'POST',
        path: '/api/auth/session',
        auth: 'none',
        orgScope: 'none',
        verification: 'assumed',
        requestShape: {
          body: 'SignInInput { email: string; password: string }',
        },
        responseShape: {
          body: 'SessionResponse { session: SessionSnapshot }',
        },
        notes: [
          'TODO(contract): Confirm this route exists and is the intended mobile sign-in entrypoint.',
          'TODO(contract): Confirm if the response also sets cookies or expects token refresh elsewhere.',
        ],
      } satisfies EndpointContract<{ body: string }, { body: string }>,
      currentSession: {
        method: 'GET',
        path: '/api/auth/session',
        auth: 'bearer',
        orgScope: 'none',
        verification: 'assumed',
        requestShape: {
          body: 'none',
        },
        responseShape: {
          body: 'SessionResponse { session: SessionSnapshot }',
        },
        notes: [
          'TODO(contract): Confirm whether this route accepts bearer auth for session restoration.',
          'TODO(contract): Confirm whether the active org should be echoed back or derived server-side.',
        ],
      } satisfies EndpointContract<NoRequest, { body: string }>,
    },
    profile: {
      currentOrg: {
        method: 'GET',
        path: '/api/client/profile',
        auth: 'bearer',
        orgScope: 'required',
        verification: 'assumed',
        requestShape: {
          body: 'none',
        },
        responseShape: {
          body: 'CurrentOrgProfile',
        },
        notes: [
          'TODO(contract): Confirm the final path and whether this is org-scoped or user-scoped.',
        ],
      } satisfies EndpointContract<NoRequest, { body: string }>,
    },
    reports: {
      list: {
        method: 'GET',
        // Workspace canonical route: GET /api/reports/history
        // Returns a bundle containing snapshot summaries for the org.
        path: '/api/reports/history',
        auth: 'bearer',
        orgScope: 'required',
        verification: 'assumed',
        requestShape: {
          body: 'none',
          query: ['orgId?: string', 'limit?: number', 'clientVisibleOnly?: boolean'],
        },
        responseShape: {
          body: 'ReportHistoryBundle { snapshots: ReportSummary[]; updates: ClientUpdate[] }',
        },
        notes: [
          'Returns snapshot-derived summaries. Mobile reads summaries from the snapshots array.',
          'TODO(contract): Confirm auth model — bearer token must resolve to the correct org.',
        ],
      } satisfies EndpointContract<NoRequest, { body: string }>,
      detail: {
        method: 'GET',
        // Workspace canonical route: GET /api/reports/[id]?type=snapshot
        // Returns { report: UnifiedAnalysisReportV1, owner_report: SecondLookOwnerReportV1 }.
        // Mobile reads owner_report only.
        path: '/api/reports/:reportId',
        auth: 'bearer',
        orgScope: 'required',
        verification: 'assumed',
        requestShape: {
          body: 'none',
          query: ['type: "snapshot"'],
        },
        responseShape: {
          body: 'ReportDetailResponse { owner_report: SecondLookOwnerReportV1 }',
        },
        notes: [
          'The owner_report field contains the SecondLookOwnerReportV1 canonical artifact.',
          'The raw unified report field is ignored by the mobile client.',
          'TODO(contract): Confirm bearer auth grants access to the correct snapshot row via RLS.',
        ],
      } satisfies EndpointContract<NoRequest, { body: string }>,
    },
    alerts: {
      list: {
        method: 'GET',
        // Alerts are derived from the same /api/reports/history endpoint.
        // The workspace returns { snapshots: [...], updates: [...] } and mobile extracts the updates array.
        // client_updates with status='published' are surfaced as alerts in the mobile feed.
        path: '/api/reports/history',
        auth: 'bearer',
        orgScope: 'required',
        verification: 'assumed',
        requestShape: {
          body: 'none',
          query: ['clientVisibleOnly: true'],
        },
        responseShape: {
          body: 'ReportHistoryBundle { updates: RawClientUpdate[] } — mobile reads updates only',
        },
        notes: [
          'No standalone /api/client/alerts route exists in the workspace.',
          'Mobile extracts client_updates from the reports history bundle and normalizes to ClientAlert.',
          'Only status=published updates are surfaced. update_type drives level (milestone→warning, others→info).',
        ],
      } satisfies EndpointContract<NoRequest, { body: string }>,
    },
    uploads: {
      list: {
        method: 'GET',
        // Workspace canonical route: GET /api/client-uploads?org_id=
        path: '/api/client-uploads',
        auth: 'bearer',
        orgScope: 'required',
        verification: 'assumed',
        requestShape: {
          body: 'none',
          query: ['org_id: string (required — workspace reads from query, not header)'],
        },
        responseShape: {
          body: 'RawClientUpload[] from uploads table',
        },
        notes: [
          'Workspace stores meta: { filename, size, contentType } as JSONB.',
          'Mobile normalizes RawClientUpload → UploadSummary via adapter.',
          'TODO(contract): Confirm org_id is read from ?org_id= query param.',
        ],
      } satisfies EndpointContract<NoRequest, { body: string }>,
      create: {
        method: 'POST',
        // Workspace canonical route: POST /api/client-uploads
        path: '/api/client-uploads',
        auth: 'bearer',
        orgScope: 'required',
        verification: 'assumed',
        requestShape: {
          body: 'multipart/form-data with fields: file, org_id, type?',
        },
        responseShape: {
          body: 'RawClientUpload (row inserted into uploads table)',
        },
        notes: [
          'Workspace hardcodes kind="estimates" for client uploads.',
          'Include org_id as form field so workspace route can call requireOrgAccess.',
          'TODO(contract): Confirm correct multipart field names and whether type field is required.',
        ],
      } satisfies EndpointContract<{ body: string }, { body: string }>,
    },
    requests: {
      list: {
        method: 'GET',
        // Workspace canonical route: GET /api/messages?org_id=&channel=client
        // The messages table stores all client-channel communication visible to both sides.
        path: '/api/messages',
        auth: 'bearer',
        orgScope: 'required',
        verification: 'assumed',
        requestShape: {
          body: 'none',
          query: ['org_id: string (required)', 'channel: "client"'],
        },
        responseShape: {
          body: 'RawMessage[] from messages table',
        },
        notes: [
          'Replaces /api/client/requests — no such route exists in the workspace.',
          'org_id must be passed as query param; workspace reads from searchParams not headers.',
          'Mobile normalizes RawMessage → SupportRequest via adapter.',
          'TODO(contract): Confirm messages table RLS allows client portal users to read org messages.',
        ],
      } satisfies EndpointContract<NoRequest, { body: string }>,
      create: {
        method: 'POST',
        // Workspace canonical route: POST /api/messages
        path: '/api/messages',
        auth: 'bearer',
        orgScope: 'required',
        verification: 'assumed',
        requestShape: {
          body: '{ org_id: string; channel: "client"; body: string; context: { subject: string } }',
        },
        responseShape: {
          body: 'RawMessage (row inserted into messages table)',
        },
        notes: [
          'RLS requires sender_user_id = auth.uid() on INSERT.',
          'context JSONB carries subject and other metadata not in the messages table schema.',
          'TODO(contract): Confirm INSERT returns the full row including id and created_at.',
        ],
      } satisfies EndpointContract<{ body: string }, { body: string }>,
    },
    billing: {
      summary: {
        method: 'GET',
        path: '/api/billing/summary',
        auth: 'bearer',
        orgScope: 'required',
        verification: 'assumed',
        requestShape: {
          body: 'none',
        },
        responseShape: {
          body: 'BillingSummary',
        },
        notes: [
          'The server-side billing write routes already exist.',
          'TODO(contract): Confirm the mobile read endpoint path and the final summary payload.',
        ],
      } satisfies EndpointContract<NoRequest, { body: string }>,
    },
  },
} as const;

export const backendPaths = {
  auth: {
    signIn: backendContract.endpoints.auth.signIn.path,
    currentSession: backendContract.endpoints.auth.currentSession.path,
  },
  profile: {
    currentOrg: backendContract.endpoints.profile.currentOrg.path,
  },
  reports: {
    list: backendContract.endpoints.reports.list.path,
    detail: (reportId: string) =>
      backendContract.endpoints.reports.detail.path.replace(':reportId', reportId),
  },
  alerts: {
    list: backendContract.endpoints.alerts.list.path,
  },
  uploads: {
    list: backendContract.endpoints.uploads.list.path,
    create: backendContract.endpoints.uploads.create.path,
  },
  requests: {
    list: backendContract.endpoints.requests.list.path,
    create: backendContract.endpoints.requests.create.path,
  },
  billing: {
    summary: backendContract.endpoints.billing.summary.path,
  },
} as const;

export type BackendContract = typeof backendContract;
export type SignInContractInput = SignInInput;
export type SignInContractResponse = SessionResponse;
export type CurrentOrgProfileContractResponse = CurrentOrgProfile;
export type ReportListContractResponse = ReportSummary[];
export type ReportDetailContractResponse = ReportDetailResponse;
export type OwnerReportContractShape = SecondLookOwnerReportV1;
export type AlertsListContractResponse = ClientAlert[];
export type UploadListContractResponse = UploadSummary[];
export type UploadCreateContractInput = CreateUploadInput;
export type UploadCreateContractResponse = UploadSummary;
export type RequestsListContractResponse = SupportRequest[];
export type RequestCreateContractInput = CreateSupportRequestInput;
export type RequestCreateContractResponse = SupportRequest;
export type BillingSummaryContractResponse = BillingSummary;
