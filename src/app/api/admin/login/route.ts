import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { createSessionToken, getSessionCookieOptions, SESSION_COOKIE } from "@/lib/auth";
import { isRateLimited, requestAddress } from "@/lib/rate-limit";

const loginSchema = z.object({
  login: z.string().trim().min(1).max(254),
  password: z.string().min(1).max(200),
});

export async function POST(request: Request) {
  if (isRateLimited(`admin-login:${requestAddress(request)}`, 5, 15 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many login attempts. Please wait and try again." }, { status: 429 });
  }
  if (!process.env.ADMIN_LOGIN || !process.env.ADMIN_PASSWORD_HASH || !process.env.AUTH_SECRET || process.env.AUTH_SECRET.length < 32) {
    return NextResponse.json({ error: "Admin login is not configured. Set ADMIN_LOGIN, ADMIN_PASSWORD_HASH, and a 32+ character AUTH_SECRET." }, { status: 503 });
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid login request." }, { status: 400 });
  }
  const parsed = loginSchema.safeParse(payload);
  if (!parsed.success) return NextResponse.json({ error: "Enter your phone number and password." }, { status: 400 });

  const loginMatches = parsed.data.login.toLowerCase() === process.env.ADMIN_LOGIN.trim().toLowerCase();
  const passwordMatches = await bcrypt.compare(parsed.data.password, process.env.ADMIN_PASSWORD_HASH);
  if (!loginMatches || !passwordMatches) {
    return NextResponse.json({ error: "Phone number or password is incorrect." }, { status: 401 });
  }

  const token = await createSessionToken(process.env.ADMIN_LOGIN);
  const response = NextResponse.json({ success: true });
  response.cookies.set(SESSION_COOKIE, token, getSessionCookieOptions());
  return response;
}
