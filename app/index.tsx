import { Redirect } from 'expo-router';

import { LoadingState } from '@/src/components/feedback/loading-state';
import { useSession } from '@/src/hooks/use-session';
import { tokens } from '@/src/theme/tokens';

export default function IndexScreen() {
  const { status } = useSession();

  if (status === 'loading') {
    return <LoadingState fullScreen label="Preparing your workspace" color={tokens.colors.ink} />;
  }

  return <Redirect href={status === 'authenticated' ? '/(app)/(tabs)/overview' : '/(auth)/sign-in'} />;
}
