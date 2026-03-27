import { useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ActionButton } from '@/src/components/forms/action-button';
import { TextField } from '@/src/components/forms/text-field';
import type { CreateSupportRequestInput } from '@/src/types/request';
import { validateSupportRequest } from '@/src/utils/validation';

type RequestFormProps = {
  onSubmit: (input: CreateSupportRequestInput) => Promise<void>;
};

export function RequestForm({ onSubmit }: RequestFormProps) {
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof CreateSupportRequestInput, string>>>({});

  async function handleSubmit() {
    const input = { subject, message };
    const nextErrors = validateSupportRequest(input);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      await onSubmit(input);
      setSubject('');
      setMessage('');
      setErrors({});
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.form}>
      <TextField label="Subject" value={subject} onChangeText={setSubject} error={errors.subject} />
      <TextField
        label="What do you need from us?"
        value={message}
        onChangeText={setMessage}
        error={errors.message}
        multiline
      />
      <ActionButton label="Send request" onPress={handleSubmit} loading={loading} />
    </View>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 16,
  },
});
