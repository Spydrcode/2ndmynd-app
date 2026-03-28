import * as DocumentPicker from 'expo-document-picker';
import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { ActionButton } from '@/src/components/forms/action-button';
import { TextField } from '@/src/components/forms/text-field';
import { tokens } from '@/src/theme/tokens';
import type { CreateUploadInput } from '@/src/types/upload';
import { validateUploadDescription } from '@/src/utils/validation';

type FilePickerUploadCardProps = {
  onSubmit: (input: CreateUploadInput) => Promise<void>;
};

export function FilePickerUploadCard({ onSubmit }: FilePickerUploadCardProps) {
  const [selectedFile, setSelectedFile] = useState<DocumentPicker.DocumentPickerAsset | null>(null);
  const [description, setDescription] = useState('');
  const [descriptionError, setDescriptionError] = useState<string | undefined>();
  const [loading, setLoading] = useState(false);

  async function handlePickFile() {
    const result = await DocumentPicker.getDocumentAsync({ multiple: false, copyToCacheDirectory: false });

    if (result.canceled) {
      return;
    }

    setSelectedFile(result.assets[0] ?? null);
  }

  async function handleSubmit() {
    if (!selectedFile) {
      return;
    }

    const nextError = validateUploadDescription(description);
    setDescriptionError(nextError);

    if (nextError) {
      return;
    }

    setLoading(true);

    try {
      await onSubmit({
        uri: selectedFile.uri,
        name: selectedFile.name,
        mimeType: selectedFile.mimeType,
        size: selectedFile.size,
        description,
      });

      setSelectedFile(null);
      setDescription('');
      setDescriptionError(undefined);
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.card}>
      <Text style={styles.title}>New upload</Text>
      <Text style={styles.description}>
        Send a file with a short note so it can be routed into the current workstream.
      </Text>
      <ActionButton
        label={selectedFile ? 'Choose a different file' : 'Choose a file'}
        onPress={handlePickFile}
        secondary
      />
      {selectedFile ? (
        <View style={styles.fileMeta}>
          <Text style={styles.fileName}>{selectedFile.name}</Text>
          <Text style={styles.fileInfo}>
            {selectedFile.mimeType ?? 'File'} {selectedFile.size ? `• ${Math.round(selectedFile.size / 1024)} KB` : ''}
          </Text>
        </View>
      ) : null}
      <TextField
        label="Routing note (optional)"
        value={description}
        onChangeText={setDescription}
        error={descriptionError}
        multiline
      />
      <ActionButton label="Submit upload" onPress={handleSubmit} disabled={!selectedFile} loading={loading} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: tokens.spacing.md,
    padding: tokens.spacing.lg,
    borderRadius: tokens.radius.lg,
    backgroundColor: tokens.colors.surface,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    ...tokens.shadow,
  },
  title: {
    fontSize: tokens.typography.section,
    color: tokens.colors.ink,
    fontWeight: '700',
  },
  description: {
    color: tokens.colors.muted,
    lineHeight: 22,
  },
  fileMeta: {
    gap: 4,
    padding: tokens.spacing.md,
    borderRadius: tokens.radius.md,
    backgroundColor: tokens.colors.surfaceMuted,
  },
  fileName: {
    color: tokens.colors.ink,
    fontWeight: '700',
  },
  fileInfo: {
    color: tokens.colors.muted,
    fontSize: tokens.typography.detail,
  },
});
