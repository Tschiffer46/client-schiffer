import { NextRequest, NextResponse } from "next/server";
import { login } from "@/lib/auth";
import { clearFailures, isLockedOut, limitsFor, recordFailure } from "@/lib/rate-limit";

export async function POST(req: NextRequest) {
  const limits = limitsFor(req.headers);
  if (isLockedOut(limits)) {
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
    recordFailure(limits);
    return NextResponse.json({ error: "Fel lösenord" }, { status: 401 });
  }

  clearFailures(limits);
  return NextResponse.json({ ok: true });
}
