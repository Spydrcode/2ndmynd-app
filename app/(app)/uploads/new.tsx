import { useRouter } from 'expo-router';

import { FilePickerUploadCard } from '@/src/components/forms/file-picker-upload-card';
import { ScreenContainer } from '@/src/components/layout/screen-container';
import { ScreenHeader } from '@/src/components/layout/screen-header';
import { useBanner } from '@/src/hooks/use-banner';
import { useSession } from '@/src/hooks/use-session';
import { uploadsService } from '@/src/services/uploads-service';
import { showError } from '@/src/utils/errors';

export default function NewUploadScreen() {
  const router = useRouter();
  const { showBanner } = useBanner();
  const { activeOrg } = useSession();

  return (
    <ScreenContainer>
      <ScreenHeader
        eyebrow="Uploads"
        title="Send a file"
        description="Attach material with a short note so it can be routed into the right workstream."
      />

      <FilePickerUploadCard
        onSubmit={async (input) => {
          try {
            await uploadsService.createUpload(input, activeOrg?.id);
            showBanner('Upload submitted.', 'success');
            router.replace('/(app)/(tabs)/uploads');
          } catch (error) {
            showBanner(showError(error), 'danger');
          }
        }}
      />
    </ScreenContainer>
  );
}
