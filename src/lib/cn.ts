/** Minimal class-name joiner. Keeps the bundle free of extra dependencies. */
export function cn(...parts: ReadonlyArray<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(' ');
}
