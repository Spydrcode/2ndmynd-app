import { useRouter } from 'expo-router';

import { EmptyState } from '@/src/components/feedback/empty-state';
import { ErrorState } from '@/src/components/feedback/error-state';
import { LoadingState } from '@/src/components/feedback/loading-state';
import { ActionButton } from '@/src/components/forms/action-button';
import { UploadListItem } from '@/src/components/items/upload-list-item';
import { ScreenContainer } from '@/src/components/layout/screen-container';
import { ScreenHeader } from '@/src/components/layout/screen-header';
import { SectionCard } from '@/src/components/layout/section-card';
import { useAsyncResource } from '@/src/hooks/use-async-resource';
import { useSession } from '@/src/hooks/use-session';
import { uploadsService } from '@/src/services/uploads-service';
import { showError } from '@/src/utils/errors';

export default function UploadsScreen() {
  const router = useRouter();
  const { activeOrg } = useSession();
  const resource = useAsyncResource(() => uploadsService.listUploads(activeOrg?.id), activeOrg?.id);

  return (
    <ScreenContainer refreshing={resource.refreshing} onRefresh={resource.refresh}>
      <ScreenHeader
        eyebrow={activeOrg?.name ?? 'Workspace'}
        title="Uploads"
        description="Use uploads for source documents, exports, or supporting material tied to current work."
      />

      <ActionButton label="New upload" onPress={() => router.push('/(app)/uploads/new')} />

      <SectionCard title="Recent files">
        {resource.loading && !resource.data ? <LoadingState label="Loading uploads" /> : null}
        {resource.error && !resource.data ? (
          <ErrorState description={showError(resource.error)} onAction={resource.refresh} />
        ) : null}
        {resource.data && resource.data.length === 0 ? (
          <EmptyState
            title="No files submitted"
            description="Files sent through the portal will be listed here with their intake status."
            actionLabel="Submit a file"
            onAction={() => router.push('/(app)/uploads/new')}
          />
        ) : null}
        {resource.data?.map((upload) => <UploadListItem key={upload.id} upload={upload} />)}
      </SectionCard>
    </ScreenContainer>
  );
}
