export function formatDate(value?: string | null) {
  if (!value) {
    return 'Not available';
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date(value));
}

export function formatRelativeDate(value?: string | null) {
  if (!value) {
    return 'Not available';
  }

  const date = new Date(value);
  const days = Math.round((date.getTime() - Date.now()) / 86_400_000);

  if (days === 0) {
    return 'Today';
  }

  if (days === 1) {
    return 'Tomorrow';
  }

  if (days === -1) {
    return 'Yesterday';
  }

  return formatDate(value);
}

export function formatCurrency(cents?: number | null) {
  if (cents == null) {
    return 'Current';
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(cents / 100);
}

export function formatPersonName(firstName?: string | null, lastName?: string | null) {
  return [firstName, lastName].filter(Boolean).join(' ').trim();
}
