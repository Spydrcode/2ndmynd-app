import { StyleSheet, Text, View } from 'react-native';

import { EmptyState } from '@/src/components/feedback/empty-state';
import { ErrorState } from '@/src/components/feedback/error-state';
import { LoadingState } from '@/src/components/feedback/loading-state';
import { StatusBadge } from '@/src/components/feedback/status-badge';
import { RequestForm } from '@/src/components/forms/request-form';
import { ScreenContainer } from '@/src/components/layout/screen-container';
import { ScreenHeader } from '@/src/components/layout/screen-header';
import { SectionCard } from '@/src/components/layout/section-card';
import { useAsyncResource } from '@/src/hooks/use-async-resource';
import { useBanner } from '@/src/hooks/use-banner';
import { useSession } from '@/src/hooks/use-session';
import { requestsService } from '@/src/services/requests-service';
import { tokens } from '@/src/theme/tokens';
import { showError } from '@/src/utils/errors';
import { formatDate } from '@/src/utils/format';

function requestTone(_status: string) {
  // Messages from the workspace messages table always have status 'open'.
  // 'info' tone is used for all open items — no urgency implied.
  return 'info' as const;
}

export default function RequestsScreen() {
  const { activeOrg } = useSession();
  const { showBanner } = useBanner();
  const resource = useAsyncResource(() => requestsService.listRequests(activeOrg?.id), activeOrg?.id);

  return (
    <ScreenContainer refreshing={resource.refreshing} onRefresh={resource.refresh}>
      <ScreenHeader
        eyebrow={activeOrg?.name ?? 'Workspace'}
        title="Requests"
        description="Use this space for support needs, clarifications, and operational follow-up."
      />

      <SectionCard title="New request" description="Keep requests specific so they can be routed quickly.">
        <RequestForm
          onSubmit={async (input) => {
            await requestsService.createRequest(input, activeOrg?.id);
            showBanner('Request sent.', 'success');
            await resource.refresh();
          }}
        />
      </SectionCard>

      <SectionCard title="Recent requests">
        {resource.loading && !resource.data ? <LoadingState label="Loading requests" /> : null}
        {resource.error && !resource.data ? (
          <ErrorState description={showError(resource.error)} onAction={resource.refresh} />
        ) : null}
        {resource.data && resource.data.length === 0 ? (
          <EmptyState
            title="No requests yet"
            description="Requests you send through the portal will stay visible here for reference."
          />
        ) : null}
        {resource.data?.map((request) => (
          <View key={request.id} style={styles.requestItem}>
            <View style={styles.requestHeader}>
              <Text style={styles.subject}>{request.subject}</Text>
              <StatusBadge label={request.status.replace('_', ' ')} tone={requestTone(request.status)} />
            </View>
            {request.messagePreview ? <Text style={styles.preview}>{request.messagePreview}</Text> : null}
            <Text style={styles.meta}>{formatDate(request.createdAt)}</Text>
          </View>
        ))}
      </SectionCard>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  requestItem: {
    gap: 8,
    paddingVertical: tokens.spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: tokens.colors.border,
  },
  requestHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: tokens.spacing.md,
  },
  subject: {
    flex: 1,
    fontSize: tokens.typography.cardTitle,
    color: tokens.colors.ink,
    fontWeight: '700',
  },
  preview: {
    color: tokens.colors.inkSoft,
    lineHeight: 21,
  },
  meta: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
  },
});
