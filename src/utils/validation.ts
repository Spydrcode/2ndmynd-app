import type { SignInInput } from '@/src/types/auth';
import type { CreateSupportRequestInput } from '@/src/types/request';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateSignIn(input: SignInInput) {
  const errors: Partial<Record<keyof SignInInput, string>> = {};

  if (!input.email.trim()) {
    errors.email = 'Email is required.';
  } else if (!emailPattern.test(input.email.trim().toLowerCase())) {
    errors.email = 'Use a valid email address.';
  }

  if (!input.password.trim()) {
    errors.password = 'Password is required.';
  }

  return errors;
}

export function validateSupportRequest(input: CreateSupportRequestInput) {
  const errors: Partial<Record<keyof CreateSupportRequestInput, string>> = {};

  if (!input.subject.trim()) {
    errors.subject = 'Subject is required.';
  }

  if (input.message.trim().length < 12) {
    errors.message = 'Add a little more detail so we can route this well.';
  }

  return errors;
}

export function validateUploadDescription(_value: string) {
  // Description is optional — the workspace /api/client-uploads route does not currently
  // store this field. Validation is kept as a hook for when backend support is added.
  return undefined;
}
