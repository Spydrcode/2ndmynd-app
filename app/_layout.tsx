import { ThemeProvider } from '@react-navigation/native';
import { Slot } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

import { BannerHost } from '@/src/components/feedback/banner-host';
import { BannerProvider } from '@/src/context/banner-context';
import { SessionProvider } from '@/src/context/session-context';
import { navigationTheme } from '@/src/theme/navigation-theme';

import 'react-native-reanimated';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <ThemeProvider value={navigationTheme}>
          <BannerProvider>
            <SessionProvider>
              <StatusBar style="dark" />
              <Slot />
              <BannerHost />
            </SessionProvider>
          </BannerProvider>
        </ThemeProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
