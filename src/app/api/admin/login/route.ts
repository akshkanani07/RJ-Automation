import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createHash } from "node:crypto";
import { z } from "zod";
import { createSessionToken, getSessionCookieOptions, SESSION_COOKIE } from "@/lib/auth";
import { getAdminPasswordState, type AdminPasswordState } from "@/lib/admin-credentials";
import { isRateLimited, RateLimitUnavailableError, requestAddress } from "@/lib/rate-limit";
import { isSameOriginRequest, readJsonBody } from "@/lib/request-security";
import { isValidTotpSecret, verifyTotpCode } from "@/lib/totp";

const loginSchema = z.object({
  login: z.string().trim().min(1).max(254),
  password: z.string().min(1).max(200),
  totp: z.string().regex(/^\d{6}$/).optional().or(z.literal("")),
});

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "This sign-in request could not be verified." }, { status: 403 });
  }
  try {
    if (await isRateLimited(`admin-login-ip:${requestAddress(request)}`, 5, 15 * 60 * 1000)) {
      return NextResponse.json({ error: "Too many login attempts. Please wait and try again." }, { status: 429 });
    }
  } catch (error: unknown) {
    if (!(error instanceof RateLimitUnavailableError)) throw error;
    console.error("Could not check the owner login rate limit.", error);
    return NextResponse.json({ error: "Sign-in is temporarily unavailable. Please try again shortly." }, { status: 503 });
  }

  const body = await readJsonBody(request, 8 * 1024);
  if (!body.ok) {
    return NextResponse.json({ error: body.error }, { status: body.status });
  }
  const parsed = loginSchema.safeParse(body.value);
  if (!parsed.success) return NextResponse.json({ error: "Enter your phone number and password." }, { status: 400 });

  const accountKey = createHash("sha256").update(parsed.data.login.toLowerCase()).digest("hex");
  const totpSecret = process.env.ADMIN_TOTP_SECRET?.trim() ?? "";
  try {
    if (await isRateLimited(`admin-login-account:${accountKey}`, 10, 15 * 60 * 1000)) {
      return NextResponse.json({ error: "Too many login attempts. Please wait and try again." }, { status: 429 });
    }
    if (totpSecret && await isRateLimited(`admin-totp-account:${accountKey}`, 5, 15 * 60 * 1000)) {
      return NextResponse.json({ error: "Too many authenticator attempts. Please wait and try again." }, { status: 429 });
    }
  } catch (error: unknown) {
    if (!(error instanceof RateLimitUnavailableError)) throw error;
    console.error("Could not check the owner account rate limit.", error);
    return NextResponse.json({ error: "Sign-in is temporarily unavailable. Please try again shortly." }, { status: 503 });
  }

  const adminLogin = process.env.ADMIN_LOGIN?.trim() ?? "";
  if (!adminLogin || !process.env.AUTH_SECRET || process.env.AUTH_SECRET.length < 32) {
    return NextResponse.json({ error: "Admin login is not configured. Set ADMIN_LOGIN and a 32+ character AUTH_SECRET." }, { status: 503 });
  }
  if (totpSecret && !isValidTotpSecret(totpSecret)) {
    console.error("ADMIN_TOTP_SECRET is not a valid Base32 authenticator secret.");
    return NextResponse.json({ error: "Admin authenticator login is misconfigured." }, { status: 503 });
  }

  let passwordState: AdminPasswordState;
  try {
    passwordState = await getAdminPasswordState();
  } catch (error: unknown) {
    console.error("Could not load the owner password configuration.", error);
    return NextResponse.json({ error: "Sign-in is temporarily unavailable. Please try again shortly." }, { status: 503 });
  }
  const validBcryptHash = /^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(passwordState.passwordHash);
  if (!validBcryptHash) {
    return NextResponse.json({ error: "Admin login is not configured with a valid bcrypt password hash." }, { status: 503 });
  }

  const loginMatches = parsed.data.login.toLowerCase() === adminLogin.toLowerCase();
  let passwordMatches = false;
  try {
    passwordMatches = await bcrypt.compare(parsed.data.password, passwordState.passwordHash);
  } catch (error: unknown) {
    console.error("Could not verify the configured admin password hash.", error);
    return NextResponse.json({ error: "Admin login is not configured correctly." }, { status: 503 });
  }
  const totpMatches = !totpSecret || (
    parsed.data.totp !== undefined &&
    parsed.data.totp !== "" &&
    verifyTotpCode(totpSecret, parsed.data.totp)
  );
  if (!loginMatches || !passwordMatches || !totpMatches) {
    return NextResponse.json({ error: "Phone number, password, or authenticator code is incorrect." }, { status: 401 });
  }

  const token = await createSessionToken(adminLogin, passwordState.passwordVersion);
  const response = NextResponse.json({ success: true }, { headers: { "Cache-Control": "no-store" } });
  response.cookies.set(SESSION_COOKIE, token, getSessionCookieOptions());
  return response;
}
