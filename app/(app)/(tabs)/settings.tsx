import { StyleSheet, Text, View } from 'react-native';

import { ActionButton } from '@/src/components/forms/action-button';
import { StatusBadge } from '@/src/components/feedback/status-badge';
import { ScreenContainer } from '@/src/components/layout/screen-container';
import { ScreenHeader } from '@/src/components/layout/screen-header';
import { SectionCard } from '@/src/components/layout/section-card';
import { env } from '@/src/config/env';
import { useSession } from '@/src/hooks/use-session';
import { tokens } from '@/src/theme/tokens';
import { formatPersonName } from '@/src/utils/format';
import { useRouter } from 'expo-router';

export default function SettingsScreen() {
  const router = useRouter();
  const { activeOrg, session, setActiveOrg, signOut } = useSession();
  const displayName = formatPersonName(session?.user.firstName, session?.user.lastName);

  return (
    <ScreenContainer>
      <ScreenHeader
        eyebrow={activeOrg?.name ?? 'Workspace'}
        title="Settings"
        description="Account access, workspace context, and support paths are kept here."
      />

      <SectionCard title="Account">
        <View style={styles.detail}>
          <Text style={styles.label}>Name</Text>
          <Text style={styles.value}>{displayName || 'Not available'}</Text>
        </View>
        <View style={styles.detail}>
          <Text style={styles.label}>Email</Text>
          <Text style={styles.value}>{session?.user.email ?? 'Not available'}</Text>
        </View>
        <View style={styles.detail}>
          <Text style={styles.label}>Role</Text>
          <Text style={styles.value}>{session?.user.role ?? 'Client'}</Text>
        </View>
      </SectionCard>

      <SectionCard title="Workspace">
        <View style={styles.workspaceHeader}>
          <Text style={styles.label}>Current organization</Text>
          {activeOrg?.status ? <StatusBadge label={activeOrg.status} tone={activeOrg.status === 'active' ? 'success' : 'warning'} /> : null}
        </View>
        <Text style={styles.value}>{activeOrg?.name ?? 'Not available'}</Text>
        {session?.orgs && session.orgs.length > 1 ? (
          <View style={styles.switcher}>
            {session.orgs.map((org) => (
              <ActionButton
                key={org.id}
                label={org.name}
                onPress={() => setActiveOrg(org.id)}
                secondary={org.id !== activeOrg?.id}
              />
            ))}
          </View>
        ) : null}
      </SectionCard>

      <SectionCard title="Portal">
        <View style={styles.detail}>
          <Text style={styles.label}>API base URL</Text>
          <Text style={styles.value}>{env.apiBaseUrl || 'Not configured'}</Text>
        </View>
        <View style={styles.actions}>
          <ActionButton label="Requests" onPress={() => router.push('/(app)/requests')} secondary style={styles.fullWidth} />
          <ActionButton label="Billing" onPress={() => router.push('/(app)/billing')} secondary style={styles.fullWidth} />
        </View>
      </SectionCard>

      <ActionButton label="Sign out" onPress={signOut} secondary />
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  detail: {
    gap: 6,
  },
  label: {
    fontSize: tokens.typography.detail,
    color: tokens.colors.muted,
    fontWeight: '600',
  },
  value: {
    color: tokens.colors.inkSoft,
    fontSize: tokens.typography.body,
  },
  workspaceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: tokens.spacing.md,
  },
  switcher: {
    gap: tokens.spacing.sm,
  },
  actions: {
    gap: tokens.spacing.sm,
  },
  fullWidth: {
    width: '100%',
  },
});
