/** Noon on a clinic date — used only for stable date labels, never for slot times. */
export function clinicNoon(dateKey: string): Date {
  const [year, month, day] = dateKey.split('-').map(Number) as [number, number, number];
  return new Date(Date.UTC(year, month - 1, day, 12, 0, 0));
}
