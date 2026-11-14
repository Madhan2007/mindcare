import { createDemoState, DEMO_STATE_VERSION, type DemoState } from '@/data/mock/seed';

/**
 * In-memory demo database with optional localStorage persistence.
 *
 * This is explicitly demo infrastructure. It exists so the booking flow, admin edits and
 * portal actions feel real without implying a backend exists. It is NOT secure, NOT shared
 * between devices and must never hold real patient information.
 */
const STORAGE_KEY = 'mindcare.demo-state';

let cached: DemoState | null = null;

function storageAvailable(): boolean {
  try {
    return typeof window !== 'undefined' && window.localStorage !== null;
  } catch {
    return false;
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}

function isDemoState(value: unknown): value is DemoState {
  if (!isRecord(value)) return false;
  return (
    value.version === DEMO_STATE_VERSION &&
    Array.isArray(value.appointments) &&
    Array.isArray(value.patients) &&
    Array.isArray(value.notifications) &&
    Array.isArray(value.services) &&
    Array.isArray(value.psychologists) &&
    Array.isArray(value.exceptions) &&
    isRecord(value.clinic)
  );
}

function persist(state: DemoState): void {
  if (!storageAvailable()) return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Quota or privacy mode — the demo keeps working in memory.
  }
}

export function getDemoState(): DemoState {
  if (cached) return cached;

  if (storageAvailable()) {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (isDemoState(parsed)) {
          cached = parsed;
          return cached;
        }
      }
    } catch {
      // Corrupt payload: fall through to a fresh seed.
    }
  }

  cached = createDemoState();
  persist(cached);
  return cached;
}

/** Mutate the demo state in place, then persist. */
export function mutateDemoState(mutator: (state: DemoState) => void): DemoState {
  const state = getDemoState();
  mutator(state);
  persist(state);
  return state;
}

/** Reset all demo data. Used by the "Reset demo data" action in the portals. */
export function resetDemoState(): DemoState {
  cached = createDemoState();
  persist(cached);
  return cached;
}

/** Small, uniform latency so loading states are exercised like a real network. */
export function simulateLatency(): Promise<void> {
  const delay = import.meta.env.MODE === 'test' ? 0 : 160;
  return delay === 0 ? Promise.resolve() : new Promise((resolve) => setTimeout(resolve, delay));
}
