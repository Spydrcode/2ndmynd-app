import { useLocalSearchParams, useRouter } from 'expo-router';

import { ErrorState } from '@/src/components/feedback/error-state';
import { LoadingState } from '@/src/components/feedback/loading-state';
import { ScreenContainer } from '@/src/components/layout/screen-container';
import { ScreenHeader } from '@/src/components/layout/screen-header';
import { CausesOfDrag } from '@/src/components/report/CausesOfDrag';
import { ExecutiveSummary } from '@/src/components/report/ExecutiveSummary';
import { FirstFix } from '@/src/components/report/FirstFix';
import { NextStep } from '@/src/components/report/NextStep';
import { PressureNext } from '@/src/components/report/PressureNext';
import { ReportHero } from '@/src/components/report/ReportHero';
import { VerificationBlock } from '@/src/components/report/VerificationBlock';
import { useAsyncResource } from '@/src/hooks/use-async-resource';
import { reportsService } from '@/src/services/reports-service';
import type { SecondLookOwnerReportV1 } from '@/src/types/report';
import { showError } from '@/src/utils/errors';

/**
 * Report detail screen — renders a SecondLookOwnerReportV1 in canonical section order:
 * hero → executive_summary → pressure_next → causes_of_drag → first_fix → verification → cta
 *
 * This is the SAME report rendered by the workspace.
 * Mobile presents it in a condensed card layout. Meaning and structure are never altered.
 */

function ReportBody({ report }: { report: SecondLookOwnerReportV1 }) {
  const router = useRouter();

  return (
    <>
      <ReportHero hero={report.hero} />
      <ExecutiveSummary section={report.executive_summary} />
      <PressureNext section={report.pressure_next} />
      <CausesOfDrag section={report.causes_of_drag} />
      <FirstFix section={report.first_fix} />
      <VerificationBlock section={report.verification} />
      <NextStep
        section={report.cta}
        onPress={(path) => {
          // The CTA path is a workspace-relative URL.
          // Open in the workspace via deep link or browser.
          void router.push({ pathname: '/(app)/(tabs)/overview' });
        }}
      />
    </>
  );
}

export default function ReportDetailScreen() {
  const params = useLocalSearchParams<{ reportId: string }>();
  const reportId = Array.isArray(params.reportId) ? params.reportId[0] : params.reportId;

  const resource = useAsyncResource(async () => {
    if (!reportId) {
      throw new Error('Report ID is missing.');
    }
    return reportsService.getReportDetail(reportId);
  }, reportId);

  return (
    <ScreenContainer refreshing={resource.refreshing} onRefresh={resource.refresh}>
      {resource.loading && !resource.data ? (
        <LoadingState label="Loading 2nd Look" />
      ) : null}

      {resource.error && !resource.data ? (
        <ErrorState description={showError(resource.error)} onAction={resource.refresh} />
      ) : null}

      {resource.data ? (
        <>
          <ScreenHeader
            eyebrow={`${resource.data.hero.report_label} | ${resource.data.meta.business_name}`}
            title={resource.data.hero.at_a_glance.primary_pressure}
            description={`Generated ${resource.data.hero.generated_on}`}
          />
          <ReportBody report={resource.data} />
        </>
      ) : null}
    </ScreenContainer>
  );
}
