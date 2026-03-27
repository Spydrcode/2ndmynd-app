import { Text } from 'react-native';

import { BillingSummaryCard } from '@/src/components/cards/billing-summary-card';
import { ErrorState } from '@/src/components/feedback/error-state';
import { LoadingState } from '@/src/components/feedback/loading-state';
import { ScreenContainer } from '@/src/components/layout/screen-container';
import { ScreenHeader } from '@/src/components/layout/screen-header';
import { SectionCard } from '@/src/components/layout/section-card';
import { useAsyncResource } from '@/src/hooks/use-async-resource';
import { useSession } from '@/src/hooks/use-session';
import { billingService } from '@/src/services/billing-service';
import { tokens } from '@/src/theme/tokens';
import { showError } from '@/src/utils/errors';

export default function BillingScreen() {
  const { activeOrg } = useSession();
  const resource = useAsyncResource(() => billingService.getBillingSummary(), activeOrg?.id);

  return (
    <ScreenContainer refreshing={resource.refreshing} onRefresh={resource.refresh}>
      <ScreenHeader
        eyebrow={activeOrg?.name ?? 'Workspace'}
        title="Billing"
        description="A simple view of current billing standing. Changes still route through support."
      />

      <SectionCard title="Billing status">
        {resource.loading && !resource.data ? <LoadingState label="Loading billing status" /> : null}
        {resource.error && !resource.data ? (
          <ErrorState description={showError(resource.error)} onAction={resource.refresh} />
        ) : null}
        {resource.data ? <BillingSummaryCard summary={resource.data} /> : null}
      </SectionCard>

      <SectionCard title="Billing notes">
        <Text style={{ color: tokens.colors.inkSoft, lineHeight: 22 }}>
          Billing changes and payment questions should still route through support until direct client self-service is intentionally introduced.
        </Text>
      </SectionCard>
    </ScreenContainer>
  );
}
