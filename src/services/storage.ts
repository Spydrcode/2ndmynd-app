import * as SecureStore from 'expo-secure-store';

import type { SessionSnapshot } from '@/src/types/auth';

const SESSION_KEY = '2ndmynd.session';

export async function readStoredSession() {
  const raw = await SecureStore.getItemAsync(SESSION_KEY);

  if (!raw) {
    return null;
  }

  return JSON.parse(raw) as SessionSnapshot;
}

export async function storeSession(session: SessionSnapshot) {
  await SecureStore.setItemAsync(SESSION_KEY, JSON.stringify(session));
}

export async function clearStoredSession() {
  await SecureStore.deleteItemAsync(SESSION_KEY);
}
