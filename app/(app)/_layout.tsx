import { Redirect, Stack } from 'expo-router';

import { LoadingState } from '@/src/components/feedback/loading-state';
import { useSession } from '@/src/hooks/use-session';

export default function AppLayout() {
  const { status } = useSession();

  if (status === 'loading') {
    return <LoadingState fullScreen label="Loading your workspace" />;
  }

  if (status !== 'authenticated') {
    return <Redirect href="/(auth)/sign-in" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#f4f1ea' },
      }}
    >
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="reports/[reportId]" />
      <Stack.Screen name="uploads/new" options={{ presentation: 'modal' }} />
      <Stack.Screen name="requests" />
      <Stack.Screen name="billing" />
    </Stack>
  );
}
