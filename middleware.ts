import { NextRequest, NextResponse } from "next/server";
import { unsealData } from "iron-session";
import { SESSION_COOKIE, sessionSecret, type SessionData } from "@/lib/session-config";

// Everything in the family archive — pages, the JSON API and uploaded photos —
// is private. Until November 2026 only the pages checked the login; every GET
// under /api answered anyone, so all 38 people, the timeline and the photos
// were readable without the password. Checking here, once, means a new route
// is private by default instead of by remembering.
export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname.startsWith("/api/auth/")) return NextResponse.next();

  if (await hasSession(req)) return NextResponse.next();

  if (pathname.startsWith("/api/")) {
    return NextResponse.json({ error: "Ej inloggad" }, { status: 401 });
  }
  const url = req.nextUrl.clone();
  url.pathname = "/logga-in";
  url.search = "";
  return NextResponse.redirect(url);
}

async function hasSession(req: NextRequest): Promise<boolean> {
  const secret = sessionSecret();
  const sealed = req.cookies.get(SESSION_COOKIE)?.value;
  if (!secret || !sealed) return false;
  try {
    const data = await unsealData<SessionData>(sealed, { password: secret });
    return data.authenticated === true;
  } catch {
    return false;
  }
}

export const config = {
  matcher: ["/familjearkiv/:path*", "/api/:path*"],
};
