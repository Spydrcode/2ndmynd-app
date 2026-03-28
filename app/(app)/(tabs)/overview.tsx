import { useRouter } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '@/src/components/feedback/empty-state';
import { ErrorState } from '@/src/components/feedback/error-state';
import { LoadingState } from '@/src/components/feedback/loading-state';
import { StatusBadge } from '@/src/components/feedback/status-badge';
import { ActionButton } from '@/src/components/forms/action-button';
import { AlertListItem } from '@/src/components/items/alert-list-item';
import { ReportListItem } from '@/src/components/items/report-list-item';
import { UploadListItem } from '@/src/components/items/upload-list-item';
import { ScreenContainer } from '@/src/components/layout/screen-container';
import { ScreenHeader } from '@/src/components/layout/screen-header';
import { SectionCard } from '@/src/components/layout/section-card';
import { useAsyncResource } from '@/src/hooks/use-async-resource';
import { useSession } from '@/src/hooks/use-session';
import { alertsService } from '@/src/services/alerts-service';
import { profileService } from '@/src/services/profile-service';
import { reportsService } from '@/src/services/reports-service';
import { uploadsService } from '@/src/services/uploads-service';
import { tokens } from '@/src/theme/tokens';
import { showError } from '@/src/utils/errors';
import { formatPersonName } from '@/src/utils/format';

function statusTone(status?: string | null) {
  switch (status) {
    case 'active':
      return 'success';
    case 'attention':
      return 'warning';
    case 'paused':
      return 'neutral';
    default:
      return 'info';
  }
}

export default function OverviewScreen() {
  const router = useRouter();
  const { activeOrg, session } = useSession();
  const displayName = formatPersonName(session?.user.firstName, session?.user.lastName);

  const resource = useAsyncResource(
    async () => {
      const [profile, reports, alerts, uploads] = await Promise.all([
        profileService.getCurrentOrgProfile(),
        reportsService.listReports(1),
        alertsService.listAlerts(activeOrg?.id),
        uploadsService.listUploads(activeOrg?.id, 2),
      ]);

      return { profile, reports, alerts, uploads };
    },
    activeOrg?.id
  );

  const hasData = Boolean(resource.data);

  return (
    <ScreenContainer refreshing={resource.refreshing} onRefresh={resource.refresh}>
      <ScreenHeader
        eyebrow={activeOrg?.name ?? 'Workspace'}
        title={displayName ? `Hello, ${displayName}` : 'Hello'}
        description="Current status, the latest material, and the next step in one place."
      />

      {resource.loading && !hasData ? <LoadingState label="Loading current status" /> : null}
      {resource.error && !hasData ? (
        <ErrorState description={showError(resource.error)} onAction={resource.refresh} />
      ) : null}

      {resource.data ? (
        <>
          <SectionCard title="Current status" description="The current working position for this organization.">
            <StatusBadge
              label={resource.data.profile.relationshipStatus ?? 'in review'}
              tone={statusTone(resource.data.profile.relationshipStatus)}
            />
            <View style={styles.detailBlock}>
              <Text style={styles.label}>Next step</Text>
              <Text style={styles.bodyText}>
                {resource.data.profile.nextStep ?? 'No next step has been published yet.'}
              </Text>
            </View>
            <View style={styles.detailBlock}>
              <Text style={styles.label}>Support contact</Text>
              <Text style={styles.bodyText}>
                {resource.data.profile.supportEmail ?? resource.data.profile.primaryContactEmail ?? 'Not available'}
              </Text>
            </View>
          </SectionCard>

          <SectionCard
            title="Latest 2nd Look"
            description="A calm written read: where pressure is building, what is causing the drag, and what to do first."
            actionLabel="Open archive"
            onActionPress={() => router.push('/(app)/(tabs)/reports')}
          >
            {resource.data.reports.length > 0 ? (
              <ReportListItem
                report={resource.data.reports[0]}
                onPress={() =>
                  router.push({
                    pathname: '/(app)/reports/[reportId]',
                    params: { reportId: resource.data!.reports[0].id },
                  })
                }
              />
            ) : (
              <EmptyState
                title="No 2nd Look yet"
                description="A 2nd Look will appear here once the current run is ready."
              />
            )}
          </SectionCard>

          <SectionCard
            title="Alerts"
            description="Only current operational items are surfaced here."
            actionLabel="Open feed"
            onActionPress={() => router.push('/(app)/(tabs)/alerts')}
          >
            {resource.data.alerts.length > 0 ? (
              resource.data.alerts.map((alert) => <AlertListItem alert={alert} key={alert.id} />)
            ) : (
              <EmptyState
                title="No active alerts"
                description="When something needs attention, it will be listed here."
              />
            )}
          </SectionCard>

          <SectionCard
            title="Recent uploads"
            description="Files already received or still moving through intake."
            actionLabel="Manage uploads"
            onActionPress={() => router.push('/(app)/(tabs)/uploads')}
          >
            {resource.data.uploads.length > 0 ? (
              resource.data.uploads.map((upload) => <UploadListItem key={upload.id} upload={upload} />)
            ) : (
              <EmptyState
                title="No uploads yet"
                description="Use the upload flow when you need to send source material or supporting files."
                actionLabel="New upload"
                onAction={() => router.push('/(app)/uploads/new')}
              />
            )}
          </SectionCard>

          <SectionCard title="Support" description="Use the portal for requests, documents, and account questions.">
            <View style={styles.actions}>
              <ActionButton label="Open requests" onPress={() => router.push('/(app)/requests')} style={styles.actionButton} />
              <ActionButton
                label="Billing status"
                onPress={() => router.push('/(app)/billing')}
                secondary
                style={styles.actionButton}
              />
            </View>
          </SectionCard>
        </>
      ) : null}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  detailBlock: {
    gap: 6,
  },
  label: {
    fontSize: tokens.typography.detail,
    color: tokens.colors.muted,
    fontWeight: '600',
  },
  bodyText: {
    color: tokens.colors.inkSoft,
    fontSize: tokens.typography.body,
    lineHeight: 24,
  },
  actions: {
    gap: tokens.spacing.sm,
  },
  actionButton: {
    width: '100%',
  },
});
