// Brute-force brake for the archive password. In memory, per container: a
// restart forgets it, which is fine — the point is that a script cannot try
// thousands of passwords an hour against a single shared family password.
const WINDOW_MS = 15 * 60 * 1000;
const MAX_FAILURES = 10;
const failures = new Map<string, { count: number; first: number }>();

export function clientIp(headers: Headers): string {
  return (
    headers.get("cf-connecting-ip") ||
    headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    headers.get("x-real-ip") ||
    "okänd"
  );
}

export function isLockedOut(ip: string): boolean {
  const f = failures.get(ip);
  if (!f) return false;
  if (Date.now() - f.first > WINDOW_MS) {
    failures.delete(ip);
    return false;
  }
  return f.count >= MAX_FAILURES;
}

export function recordFailure(ip: string) {
  const f = failures.get(ip);
  if (!f || Date.now() - f.first > WINDOW_MS) {
    failures.set(ip, { count: 1, first: Date.now() });
  } else {
    f.count++;
  }
}

export function clearFailures(ip: string) {
  failures.delete(ip);
}
