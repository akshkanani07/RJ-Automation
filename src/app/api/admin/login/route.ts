import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { createSessionToken, getSessionCookieOptions, SESSION_COOKIE } from "@/lib/auth";
import { isRateLimited, requestAddress } from "@/lib/rate-limit";
import { isSameOriginRequest, readJsonBody } from "@/lib/request-security";

const loginSchema = z.object({
  login: z.string().trim().min(1).max(254),
  password: z.string().min(1).max(200),
});

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "This sign-in request could not be verified." }, { status: 403 });
  }
  if (isRateLimited(`admin-login:${requestAddress(request)}`, 5, 15 * 60 * 1000)) {
    return NextResponse.json({ error: "Too many login attempts. Please wait and try again." }, { status: 429 });
  }
  const passwordHash = process.env.ADMIN_PASSWORD_HASH ?? "";
  const validBcryptHash = /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(passwordHash);
  if (!process.env.ADMIN_LOGIN || !validBcryptHash || !process.env.AUTH_SECRET || process.env.AUTH_SECRET.length < 32) {
    return NextResponse.json({ error: "Admin login is not configured. Set ADMIN_LOGIN, ADMIN_PASSWORD_HASH, and a 32+ character AUTH_SECRET." }, { status: 503 });
  }

  const body = await readJsonBody(request, 8 * 1024);
  if (!body.ok) {
    return NextResponse.json({ error: body.error }, { status: body.status });
  }
  const parsed = loginSchema.safeParse(body.value);
  if (!parsed.success) return NextResponse.json({ error: "Enter your phone number and password." }, { status: 400 });

  const loginMatches = parsed.data.login.toLowerCase() === process.env.ADMIN_LOGIN.trim().toLowerCase();
  let passwordMatches = false;
  try {
    passwordMatches = await bcrypt.compare(parsed.data.password, passwordHash);
  } catch (error: unknown) {
    console.error("Could not verify the configured admin password hash.", error);
    return NextResponse.json({ error: "Admin login is not configured correctly." }, { status: 503 });
  }
  if (!loginMatches || !passwordMatches) {
    return NextResponse.json({ error: "Phone number or password is incorrect." }, { status: 401 });
  }

  const token = await createSessionToken(process.env.ADMIN_LOGIN);
  const response = NextResponse.json({ success: true }, { headers: { "Cache-Control": "no-store" } });
  response.cookies.set(SESSION_COOKIE, token, getSessionCookieOptions());
  return response;
}
