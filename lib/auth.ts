import { getIronSession } from "iron-session";
import { cookies } from "next/headers";
import bcrypt from "bcrypt";
import { sessionOptions, sessionSecret, type SessionData } from "./session-config";

export async function getSession() {
  // cookies() first, always: it is what tells Next.js the page depends on the
  // request. Returning before it made the archive pages "static", and the
  // build then tried to prerender them against a database that is not there.
  const cookieStore = await cookies();
  const secret = sessionSecret();
  if (!secret) return null;
  return getIronSession<SessionData>(cookieStore, sessionOptions(secret));
}

export async function isAuthenticated(): Promise<boolean> {
  const session = await getSession();
  return session?.authenticated === true;
}

export async function login(password: string): Promise<boolean> {
  const hash = process.env.AUTH_PASSWORD_HASH;
  const session = await getSession();
  if (!hash || !session) {
    console.error(
      "Familjearkivet: AUTH_PASSWORD_HASH eller SESSION_SECRET (minst 32 tecken) saknas — inloggning avstängd"
    );
    return false;
  }

  const valid = await bcrypt.compare(password, hash);
  if (!valid) return false;

  session.authenticated = true;
  await session.save();
  return true;
}

export async function logout() {
  const session = await getSession();
  session?.destroy();
}
