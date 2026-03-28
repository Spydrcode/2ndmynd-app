import { EmptyState } from '@/src/components/feedback/empty-state';
import { ErrorState } from '@/src/components/feedback/error-state';
import { LoadingState } from '@/src/components/feedback/loading-state';
import { AlertListItem } from '@/src/components/items/alert-list-item';
import { ScreenContainer } from '@/src/components/layout/screen-container';
import { ScreenHeader } from '@/src/components/layout/screen-header';
import { SectionCard } from '@/src/components/layout/section-card';
import { useAsyncResource } from '@/src/hooks/use-async-resource';
import { useSession } from '@/src/hooks/use-session';
import { alertsService } from '@/src/services/alerts-service';
import { showError } from '@/src/utils/errors';

export default function AlertsScreen() {
  const { activeOrg } = useSession();
  const resource = useAsyncResource(() => alertsService.listAlerts(activeOrg?.id), activeOrg?.id);

  return (
    <ScreenContainer refreshing={resource.refreshing} onRefresh={resource.refresh}>
      <ScreenHeader
        eyebrow={activeOrg?.name ?? 'Workspace'}
        title="Alerts"
        description="Only items that need visibility or follow-up are surfaced in the feed."
      />

      <SectionCard title="Current feed">
        {resource.loading && !resource.data ? <LoadingState label="Loading alerts" /> : null}
        {resource.error && !resource.data ? (
          <ErrorState description={showError(resource.error)} onAction={resource.refresh} />
        ) : null}
        {resource.data && resource.data.length === 0 ? (
          <EmptyState
            title="No alerts"
            description="The feed is clear right now. New items will appear here if attention is needed."
          />
        ) : null}
        {resource.data?.map((alert) => <AlertListItem alert={alert} key={alert.id} />)}
      </SectionCard>
    </ScreenContainer>
  );
}
