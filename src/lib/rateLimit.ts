const WINDOW_MS = 10 * 60 * 1000;
// Generous, because mobile guests often share one IP address.
const MAX_REQUESTS = 20;

/** In-memory limiter: resets on restart and is per server instance. */
export function createRateLimiter(max = MAX_REQUESTS, windowMs = WINDOW_MS) {
  let hits: ReadonlyMap<string, readonly number[]> = new Map();

  return function isAllowed(key: string, now = Date.now()) {
    const recent = new Map(
      [...hits]
        .map(([k, times]) => [k, times.filter((time) => now - time < windowMs)] as const)
        .filter(([, times]) => times.length > 0),
    );
    const previous = recent.get(key) ?? [];
    const allowed = previous.length < max;
    hits = allowed ? recent.set(key, [...previous, now]) : recent;
    return allowed;
  };
}
