import { Redirect, Stack } from 'expo-router';

import { useSession } from '@/src/hooks/use-session';

export default function AuthLayout() {
  const { status } = useSession();

  if (status === 'authenticated') {
    return <Redirect href="/(app)/(tabs)/overview" />;
  }

  return (
    <Stack
      screenOptions={{
        headerShown: false,
        contentStyle: { backgroundColor: '#f4f1ea' },
      }}
    />
  );
}
