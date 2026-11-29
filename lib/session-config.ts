import type { SessionOptions } from "iron-session";

export interface SessionData {
  authenticated?: boolean;
}

export const SESSION_COOKIE = "schiffer-session";

// The cookie is sealed with this secret. A secret that is public — like the
// old hard-coded fallback that sat in this file — lets anyone mint their own
// "authenticated" cookie, so in production a missing or short secret locks the
// archive instead of silently falling back. Development keeps a local default.
export function sessionSecret(): string | null {
  const s = process.env.SESSION_SECRET;
  if (s && s.length >= 32) return s;
  if (process.env.NODE_ENV !== "production") {
    return "local-dev-secret-only-used-outside-production!!";
  }
  return null;
}

export function sessionOptions(secret: string): SessionOptions {
  return {
    password: secret,
    cookieName: SESSION_COOKIE,
    cookieOptions: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30, // 30 days
    },
  };
}
