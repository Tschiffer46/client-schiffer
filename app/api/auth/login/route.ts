import { NextRequest, NextResponse } from "next/server";
import { login } from "@/lib/auth";
import { clearFailures, clientIp, isLockedOut, recordFailure } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const ip = clientIp(req.headers);
  if (isLockedOut(ip)) {
    return NextResponse.json(
      { error: "För många försök. Vänta en kvart och försök igen." },
      { status: 429 }
    );
  }

  const body = await req.json().catch(() => ({}));
  const password = body?.password;
  if (!password || typeof password !== "string") {
    return NextResponse.json({ error: "Lösenord saknas" }, { status: 400 });
  }

  const success = await login(password);
  if (!success) {
    recordFailure(ip);
    return NextResponse.json({ error: "Fel lösenord" }, { status: 401 });
  }

  clearFailures(ip);
  return NextResponse.json({ ok: true });
}
