// Brute-force brake for the archive password. In memory, per container: a
// restart forgets it, which is fine — the point is that a script cannot try
// thousands of passwords an hour against a single shared family password.
const WINDOW_MS = 15 * 60 * 1000;
const failures = new Map<string, { count: number; first: number }>();

type Limit = { key: string; max: number };

// Two counters, because no single header can be trusted on its own.
//
// Cloudflare tells us who the visitor is, but only for requests that came
// through Cloudflare. Whoever talks to the server directly writes
// cf-connecting-ip and x-forwarded-for themselves, and by changing them on
// every attempt they used to get a fresh allowance of ten each time.
//
// x-real-ip is set by our own proxy to the address that actually connected and
// cannot be forged, but behind Cloudflare it is one of Cloudflare's, shared by
// many visitors. So it gets a higher ceiling: high enough that a relative who
// has forgotten the password does not lock out the others, low enough to stop
// a script.
export function limitsFor(headers: Headers): Limit[] {
  const peer = headers.get("x-real-ip")?.trim() || lastHop(headers) || "okänd";
  const visitor = headers.get("cf-connecting-ip")?.trim() || peer;
  return [
    { key: `besökare:${visitor}`, max: 10 },
    { key: `anslutning:${peer}`, max: 40 },
  ];
}

// Proxies append to x-forwarded-for, so only the last entry is our own.
function lastHop(headers: Headers): string | undefined {
  return headers.get("x-forwarded-for")?.split(",").pop()?.trim() || undefined;
}

function expired(f: { first: number }): boolean {
  return Date.now() - f.first > WINDOW_MS;
}

export function isLockedOut(limits: Limit[]): boolean {
  // Made-up addresses must not be able to fill the memory.
  for (const [key, f] of failures) if (expired(f)) failures.delete(key);
  return limits.some(({ key, max }) => (failures.get(key)?.count ?? 0) >= max);
}

export function recordFailure(limits: Limit[]) {
  for (const { key } of limits) {
    const f = failures.get(key);
    if (!f || expired(f)) failures.set(key, { count: 1, first: Date.now() });
    else f.count++;
  }
}

// Only the visitor's own counter: a relative who logs in through the same
// Cloudflare address must not hand a script a new allowance.
export function clearFailures([visitor]: Limit[]) {
  failures.delete(visitor.key);
}
