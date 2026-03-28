import { Tabs } from 'expo-router';

import { AppIcon } from '@/src/components/ui/app-icon';
import { appIcons } from '@/src/theme/icons';
import { tokens } from '@/src/theme/tokens';

export default function AppTabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: tokens.colors.accent,
        tabBarInactiveTintColor: tokens.colors.muted,
        tabBarStyle: {
          backgroundColor: tokens.colors.surface,
          borderTopColor: tokens.colors.border,
          height: 72,
          paddingTop: 10,
          paddingBottom: 12,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '600',
        },
        sceneStyle: {
          backgroundColor: tokens.colors.background,
        },
      }}
    >
      <Tabs.Screen
        name="overview"
        options={{
          title: 'Home',
          tabBarIcon: ({ color, size }) => (
            <AppIcon color={color} name={appIcons.navigation.home} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="reports"
        options={{
          title: '2nd Look',
          tabBarIcon: ({ color, size }) => (
            <AppIcon color={color} name={appIcons.navigation.reports} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="alerts"
        options={{
          title: 'Alerts',
          tabBarIcon: ({ color, size }) => (
            <AppIcon color={color} name={appIcons.navigation.alerts} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="uploads"
        options={{
          title: 'Uploads',
          tabBarIcon: ({ color, size }) => (
            <AppIcon color={color} name={appIcons.navigation.uploads} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: 'Settings',
          tabBarIcon: ({ color, size }) => (
            <AppIcon color={color} name={appIcons.navigation.settings} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
