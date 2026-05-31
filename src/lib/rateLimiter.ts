const WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_ATTEMPTS = 5;

interface Entry {
  count: number;
  firstAt: number;
}

const store = new Map<string, Entry>();

export function checkRateLimit(key: string): { allowed: boolean; waitSeconds?: number } {
  const now = Date.now();
  const entry = store.get(key);

  if (!entry || now - entry.firstAt > WINDOW_MS) {
    store.set(key, { count: 1, firstAt: now });
    return { allowed: true };
  }

  if (entry.count >= MAX_ATTEMPTS) {
    const waitSeconds = Math.ceil((WINDOW_MS - (now - entry.firstAt)) / 1000);
    return { allowed: false, waitSeconds };
  }

  entry.count++;
  return { allowed: true };
}

export function resetRateLimit(key: string) {
  store.delete(key);
}
