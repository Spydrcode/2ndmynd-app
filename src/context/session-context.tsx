import { createContext, PropsWithChildren, useEffect, useState } from 'react';
import { authService } from '@/src/services/auth-service';
import { clearStoredSession, readStoredSession, storeSession } from '@/src/services/storage';
import { configureApiClient } from '@/src/services/api-client';
import type { SessionSnapshot, SignInInput } from '@/src/types/auth';
import type { OrgSummary } from '@/src/types/org';

type SessionStatus = 'loading' | 'authenticated' | 'signed-out';

type SessionContextValue = {
  status: SessionStatus;
  session: SessionSnapshot | null;
  activeOrg: OrgSummary | null;
  signIn: (input: SignInInput) => Promise<void>;
  signOut: () => Promise<void>;
  refreshSession: () => Promise<void>;
  setActiveOrg: (orgId: string) => Promise<void>;
};

export const SessionContext = createContext<SessionContextValue | undefined>(undefined);

export function SessionProvider({ children }: PropsWithChildren) {
  const [status, setStatus] = useState<SessionStatus>('loading');
  const [session, setSession] = useState<SessionSnapshot | null>(null);

  useEffect(() => {
    configureApiClient(() => ({
      accessToken: session?.accessToken,
      orgId: session?.activeOrgId,
    }));
  }, [session]);

  useEffect(() => {
    let cancelled = false;

    async function hydrate() {
      const stored = await readStoredSession().catch(() => null);

      if (cancelled) {
        return;
      }

      if (!stored) {
        setSession(null);
        setStatus('signed-out');
        return;
      }

      setSession(stored);
      setStatus('authenticated');

      try {
        const response = await authService.getCurrentSession();

        if (!cancelled) {
          setSession(response.session);
          await storeSession(response.session);
        }
      } catch {
        if (!cancelled) {
          // Keep the last stored session for offline starts.
        }
      }
    }

    void hydrate();

    return () => {
      cancelled = true;
    };
  }, []);

  const activeOrg = session?.orgs.find((org) => org.id === session.activeOrgId) ?? null;

  const value: SessionContextValue = {
    status,
    session,
    activeOrg,
    signIn: async (input) => {
      const response = await authService.signIn(input);
      setSession(response.session);
      setStatus('authenticated');
      await storeSession(response.session);
    },
    signOut: async () => {
      // TODO(contract): Replace local-only sign-out if the backend exposes token revocation or logout.
      setSession(null);
      setStatus('signed-out');
      await clearStoredSession();
    },
    refreshSession: async () => {
      if (!session?.accessToken) {
        return;
      }

      const response = await authService.getCurrentSession();
      setSession(response.session);
      setStatus('authenticated');
      await storeSession(response.session);
    },
    setActiveOrg: async (orgId) => {
      if (!session || session.activeOrgId === orgId) {
        return;
      }

      const next = { ...session, activeOrgId: orgId };
      setSession(next);
      await storeSession(next);
    },
  };

  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>;
}
