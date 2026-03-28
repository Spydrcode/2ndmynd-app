import { useRouter } from 'expo-router';

import { EmptyState } from '@/src/components/feedback/empty-state';
import { ErrorState } from '@/src/components/feedback/error-state';
import { LoadingState } from '@/src/components/feedback/loading-state';
import { ReportListItem } from '@/src/components/items/report-list-item';
import { ScreenContainer } from '@/src/components/layout/screen-container';
import { ScreenHeader } from '@/src/components/layout/screen-header';
import { SectionCard } from '@/src/components/layout/section-card';
import { useAsyncResource } from '@/src/hooks/use-async-resource';
import { useSession } from '@/src/hooks/use-session';
import { reportsService } from '@/src/services/reports-service';
import { showError } from '@/src/utils/errors';

export default function ReportsScreen() {
  const router = useRouter();
  const { activeOrg } = useSession();
  const resource = useAsyncResource(() => reportsService.listReports(), activeOrg?.id);

  return (
    <ScreenContainer refreshing={resource.refreshing} onRefresh={resource.refresh}>
      <ScreenHeader
        eyebrow={activeOrg?.name ?? 'Workspace'}
        title="2nd Look"
        description="Each run names where pressure is building, what is causing the drag, and what to do first — in calm, written form."
      />

      <SectionCard title="2nd Look archive">
        {resource.loading && !resource.data ? <LoadingState label="Loading reports" /> : null}
        {resource.error && !resource.data ? (
          <ErrorState description={showError(resource.error)} onAction={resource.refresh} />
        ) : null}
        {resource.data && resource.data.length === 0 ? (
          <EmptyState
            title="No 2nd Look available"
            description="Completed 2nd Look runs will appear here once they are ready for review."
          />
        ) : null}
        {resource.data?.map((report) => (
          <ReportListItem
            key={report.id}
            report={report}
            onPress={() =>
              router.push({
                pathname: '/(app)/reports/[reportId]',
                params: { reportId: report.id },
              })
            }
          />
        ))}
      </SectionCard>
    </ScreenContainer>
  );
}
