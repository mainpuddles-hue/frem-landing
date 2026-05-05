const ipTimestamps = new Map<string, number[]>();

const WINDOW_MS = 5 * 60 * 1000; // 5 minutes
const MAX_REQUESTS = 5;

export function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  const timestamps = ipTimestamps.get(ip) || [];

  // Remove timestamps outside the window
  const recent = timestamps.filter((ts) => now - ts < WINDOW_MS);

  if (recent.length >= MAX_REQUESTS) {
    return false; // Rate limited
  }

  recent.push(now);
  ipTimestamps.set(ip, recent);
  return true;
}
