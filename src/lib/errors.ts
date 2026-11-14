/** Typed domain error codes — mirrors docs/architecture.md §10. */
export type DomainErrorCode =
  | 'SLOT_UNAVAILABLE'
  | 'OUTSIDE_WORKING_HOURS'
  | 'CLINIC_CLOSED'
  | 'SERVICE_INACTIVE'
  | 'PSYCHOLOGIST_UNAVAILABLE'
  | 'UNAUTHORIZED'
  | 'VALIDATION_ERROR'
  | 'NOT_FOUND';

const FALLBACK_MESSAGES: Record<DomainErrorCode, string> = {
  SLOT_UNAVAILABLE: 'That time is no longer available. Please choose another slot.',
  OUTSIDE_WORKING_HOURS: 'That time is outside the clinic’s working hours.',
  CLINIC_CLOSED: 'The clinic is closed on that day.',
  SERVICE_INACTIVE: 'That service is not currently offered.',
  PSYCHOLOGIST_UNAVAILABLE: 'That psychologist is not available at the selected time.',
  UNAUTHORIZED: 'You do not have access to this area.',
  VALIDATION_ERROR: 'Please check the details and try again.',
  NOT_FOUND: 'We could not find what you were looking for.',
};

export class DomainError extends Error {
  readonly code: DomainErrorCode;

  constructor(code: DomainErrorCode, message?: string) {
    super(message ?? FALLBACK_MESSAGES[code]);
    this.name = 'DomainError';
    this.code = code;
  }
}

export function isDomainError(error: unknown): error is DomainError {
  return error instanceof DomainError;
}

/** Safe message for UI: never surface internal details. */
export function toUserMessage(error: unknown): string {
  if (isDomainError(error)) return error.message;
  return 'Something went wrong. Please try again.';
}
