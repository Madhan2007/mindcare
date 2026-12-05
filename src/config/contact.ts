/**
 * Public contact configuration.
 *
 * No verified WhatsApp number has been supplied by the client. Keep `whatsappNumber` null until
 * a real, consented business number is confirmed. The UI then shows a clearly labelled
 * configuration placeholder instead of creating a misleading wa.me link.
 */
export const contactConfig = {
  name: 'MindCare',
  descriptor: 'Emotional & Mental Wellness Support',
  tagline: 'A safe space to feel heard.',
  email: 'hello@example-clinic.invalid',
  /** E.164 number without spaces or symbols, e.g. "919876543210". Null = not configured. */
  whatsappNumber: null as string | null,
  /** Displayed beside the WhatsApp option while the real number is not configured. */
  whatsappPlaceholder: '+91 00000 00000',
  emailIsPlaceholder: true,
  whatsappIsPlaceholder: true,
  /** Meeting links are never published; they are shared after a conversation is arranged. */
  meetPolicy:
    'Google Meet details are shared only after a time has been agreed. No meeting link is created by this website.',
  privacyNote:
    'Please do not share symptoms, diagnoses, medical history or other sensitive details in a first message.',
  serviceBoundary:
    'MindCare provides non-clinical emotional wellness support. It is not a diagnosis, therapy, psychiatric or emergency service.',
} as const;

export function whatsappHref(message?: string): string | null {
  const number = contactConfig.whatsappNumber;
  if (!number) return null;
  const digits = number.replace(/[^\d]/g, '');
  if (digits.length < 8) return null;
  const text = message?.trim();
  return text
    ? `https://wa.me/${digits}?text=${encodeURIComponent(text)}`
    : `https://wa.me/${digits}`;
}

/** Swap for a real number in one place once the client confirms it. */
export const whatsappIsAvailable = contactConfig.whatsappNumber !== null;
