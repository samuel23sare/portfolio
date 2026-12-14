export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export function validateContactForm(payload: ContactPayload): Record<string, string> {
  const errors: Record<string, string> = {};

  if (!payload.name.trim() || payload.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(payload.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!payload.subject.trim() || payload.subject.trim().length < 3) {
    errors.subject = 'Please add a short subject line.';
  }

  if (!payload.message.trim() || payload.message.trim().length < 10) {
    errors.message = 'Please share a brief message (at least 10 characters).';
  }

  return errors;
}

export function createContactMailtoUrl(
  recipient: string,
  payload: ContactPayload
): string {
  const body = [
    `Name: ${payload.name.trim()}`,
    `Email: ${payload.email.trim()}`,
    '',
    payload.message.trim(),
  ].join('\n');

  return `mailto:${recipient}?subject=${encodeURIComponent(
    payload.subject.trim()
  )}&body=${encodeURIComponent(body)}`;
}
