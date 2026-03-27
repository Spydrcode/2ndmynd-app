import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { ActionButton } from '@/src/components/forms/action-button';
import { TextField } from '@/src/components/forms/text-field';
import { ErrorState } from '@/src/components/feedback/error-state';
import { ScreenContainer } from '@/src/components/layout/screen-container';
import { ScreenHeader } from '@/src/components/layout/screen-header';
import { env } from '@/src/config/env';
import { useSession } from '@/src/hooks/use-session';
import { tokens } from '@/src/theme/tokens';
import { showError } from '@/src/utils/errors';
import { validateSignIn } from '@/src/utils/validation';

export default function SignInScreen() {
  const { signIn } = useSession();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [formError, setFormError] = useState<string | null>(null);

  async function handleSubmit() {
    const input = { email, password };
    const nextErrors = validateSignIn(input);
    setErrors(nextErrors);
    setFormError(null);

    if (Object.keys(nextErrors).length > 0) {
      return;
    }

    setLoading(true);

    try {
      await signIn({
        email: email.trim().toLowerCase(),
        password,
      });
    } catch (error) {
      setFormError(showError(error));
    } finally {
      setLoading(false);
    }
  }

  return (
    <ScreenContainer
      scrollable={false}
      contentStyle={{
        justifyContent: 'center',
      }}
    >
      <View style={styles.hero}>
        <Text style={styles.mark}>2ndmynd</Text>
        <ScreenHeader
          eyebrow="Client Portal"
          title="Quiet access to the work in motion"
          description="Review what is current, send files, raise requests, and stay aligned on the next step."
        />
      </View>

      <View style={styles.form}>
        {!env.hasApiBaseUrl ? (
          <ErrorState
            title="API base URL missing"
            description="Set EXPO_PUBLIC_API_BASE_URL before signing in so the app can reach the existing backend."
          />
        ) : null}

        {formError ? <ErrorState description={formError} title="Sign-in was not completed" /> : null}

        <TextField
          autoCapitalize="none"
          autoComplete="email"
          keyboardType="email-address"
          label="Email"
          onChangeText={setEmail}
          value={email}
          error={errors.email}
        />
        <TextField
          autoCapitalize="none"
          autoComplete="password"
          label="Password"
          onChangeText={setPassword}
          secureTextEntry
          value={password}
          error={errors.password}
        />
        <ActionButton label="Sign in" loading={loading} onPress={handleSubmit} disabled={!env.hasApiBaseUrl} />
      </View>
    </ScreenContainer>
  );
}

const styles = StyleSheet.create({
  hero: {
    gap: tokens.spacing.lg,
  },
  mark: {
    fontSize: 18,
    fontWeight: '700',
    color: tokens.colors.accent,
    letterSpacing: 0.6,
  },
  form: {
    gap: tokens.spacing.md,
    padding: tokens.spacing.lg,
    borderRadius: tokens.radius.lg,
    backgroundColor: tokens.colors.surface,
    borderWidth: 1,
    borderColor: tokens.colors.border,
    ...tokens.shadow,
  },
});
