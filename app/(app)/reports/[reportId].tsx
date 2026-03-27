import { useLocalSearchParams } from 'expo-router';
import * as Linking from 'expo-linking';
import { StyleSheet, Text, View } from 'react-native';

import { ErrorState } from '@/src/components/feedback/error-state';
import { LoadingState } from '@/src/components/feedback/loading-state';
import { ActionButton } from '@/src/components/forms/action-button';
import { ScreenContainer } from '@/src/components/layout/screen-container';
import { ScreenHeader } from '@/src/components/layout/screen-header';
import { SectionCard } from '@/src/components/layout/section-card';
import { useAsyncResource } from '@/src/hooks/use-async-resource';
import { reportsService } from '@/src/services/reports-service';
import { tokens } from '@/src/theme/tokens';
import { formatDate } from '@/src/utils/format';
import { showError } from '@/src/utils/errors';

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
      {resource.loading && !resource.data ? <LoadingState label="Loading report" /> : null}
      {resource.error && !resource.data ? (
        <ErrorState description={showError(resource.error)} onAction={resource.refresh} />
      ) : null}

      {resource.data ? (
        <>
          <ScreenHeader
            eyebrow={resource.data.periodLabel}
            title={resource.data.title}
            description={`Published ${formatDate(resource.data.publishedAt)}`}
          />

          {resource.data.body ? (
            <SectionCard title="Summary">
              <Text style={styles.body}>{resource.data.body}</Text>
            </SectionCard>
          ) : null}

          {resource.data.sections?.map((section) => (
            <SectionCard key={section.title} title={section.title}>
              <Text style={styles.body}>{section.body}</Text>
            </SectionCard>
          ))}

          {resource.data.downloadUrl ? (
            <View>
              <ActionButton
                label="Open report file"
                onPress={() => {
                  void Linking.openURL(resource.data!.downloadUrl!);
                }}
              />
            </View>
          ) : null}
        </>
      ) : null}
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  body: {
    color: tokens.colors.inkSoft,
    fontSize: tokens.typography.body,
    lineHeight: 25,
  },
});
