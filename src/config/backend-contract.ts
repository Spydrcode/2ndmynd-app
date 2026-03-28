import type { ClientAlert } from '@/src/types/alert';
import type { SessionResponse, SignInInput } from '@/src/types/auth';
import type { BillingSummary } from '@/src/types/billing';
import type { CurrentOrgProfile } from '@/src/types/org';
import type { ReportDetail, ReportSummary } from '@/src/types/report';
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
        path: '/api/client/reports',
        auth: 'bearer',
        orgScope: 'required',
        verification: 'assumed',
        requestShape: {
          body: 'none',
          query: ['limit?: number'],
        },
        responseShape: {
          body: 'ReportSummary[] with reportLabel, primaryConstraintLabel, decisionPriorityLabel, whyItMattersNowPreview',
        },
        notes: [
          'TODO(contract): Confirm whether list responses are direct arrays or wrapped in an envelope.',
          'TODO(contract): Confirm whether the backend returns explicit 2nd Look summary fields or whether the client should map them from a broader unified report shape.',
        ],
      } satisfies EndpointContract<NoRequest, { body: string }>,
      detail: {
        method: 'GET',
        path: '/api/client/reports/:reportId',
        auth: 'bearer',
        orgScope: 'required',
        verification: 'assumed',
        requestShape: {
          body: 'none',
        },
        responseShape: {
          body: 'ReportDetail including businessContextSnapshot, primaryConstraint, evidenceSignals, whyItMattersNow, decisionPriority, recommendedNextActions, predictiveWatchlist, priorDecisionReview, signalsToMonitorNextRun',
        },
        notes: [
          'TODO(contract): Confirm download URL behavior and whether report files require signed URLs.',
          'TODO(contract): Confirm exact field names for section parity with the web/workspace report model.',
          'TODO(contract): Confirm whether these fields arrive as a direct mobile payload or need mapping from decision_framework, predictions, recommendations, and prior review artifacts.',
        ],
      } satisfies EndpointContract<NoRequest, { body: string }>,
    },
    alerts: {
      list: {
        method: 'GET',
        path: '/api/client/alerts',
        auth: 'bearer',
        orgScope: 'required',
        verification: 'assumed',
        requestShape: {
          body: 'none',
          query: ['limit?: number'],
        },
        responseShape: {
          body: 'ClientAlert[]',
        },
        notes: [
          'TODO(contract): Confirm whether alert acknowledgement/read state is handled by this API or elsewhere.',
        ],
      } satisfies EndpointContract<NoRequest, { body: string }>,
    },
    uploads: {
      list: {
        method: 'GET',
        path: '/api/client/uploads',
        auth: 'bearer',
        orgScope: 'required',
        verification: 'assumed',
        requestShape: {
          body: 'none',
          query: ['limit?: number'],
        },
        responseShape: {
          body: 'UploadSummary[]',
        },
        notes: [
          'TODO(contract): Confirm whether uploads are returned newest-first and whether pagination will be added.',
        ],
      } satisfies EndpointContract<NoRequest, { body: string }>,
      create: {
        method: 'POST',
        path: '/api/client/uploads',
        auth: 'bearer',
        orgScope: 'required',
        verification: 'assumed',
        requestShape: {
          body: 'multipart/form-data with fields: file, description?',
        },
        responseShape: {
          body: 'UploadSummary',
        },
        notes: [
          'TODO(contract): Confirm multipart field names, file size limits, MIME allowlist, and whether uploads require presigned URLs instead.',
        ],
      } satisfies EndpointContract<{ body: string }, { body: string }>,
    },
    requests: {
      list: {
        method: 'GET',
        path: '/api/client/requests',
        auth: 'bearer',
        orgScope: 'required',
        verification: 'assumed',
        requestShape: {
          body: 'none',
        },
        responseShape: {
          body: 'SupportRequest[]',
        },
        notes: [
          'TODO(contract): Confirm whether this returns top-level requests only or threaded messages as well.',
        ],
      } satisfies EndpointContract<NoRequest, { body: string }>,
      create: {
        method: 'POST',
        path: '/api/client/requests',
        auth: 'bearer',
        orgScope: 'required',
        verification: 'assumed',
        requestShape: {
          body: 'CreateSupportRequestInput { subject: string; message: string }',
        },
        responseShape: {
          body: 'SupportRequest',
        },
        notes: [
          'TODO(contract): Confirm whether the response includes an initial thread entry or only the created request shell.',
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
export type ReportDetailContractResponse = ReportDetail;
export type AlertsListContractResponse = ClientAlert[];
export type UploadListContractResponse = UploadSummary[];
export type UploadCreateContractInput = CreateUploadInput;
export type UploadCreateContractResponse = UploadSummary;
export type RequestsListContractResponse = SupportRequest[];
export type RequestCreateContractInput = CreateSupportRequestInput;
export type RequestCreateContractResponse = SupportRequest;
export type BillingSummaryContractResponse = BillingSummary;
