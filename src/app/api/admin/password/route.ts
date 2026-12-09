import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createHash } from "node:crypto";
import { getAdminSession, getSessionCookieOptions, SESSION_COOKIE } from "@/lib/auth";
import {
  getAdminPasswordState,
  saveAdminPasswordHash,
  type AdminPasswordState,
} from "@/lib/admin-credentials";
import { passwordChangeSchema } from "@/lib/admin-password-schema";
import { isRateLimited, RateLimitUnavailableError, requestAddress } from "@/lib/rate-limit";
import { isSameOriginRequest, readJsonBody } from "@/lib/request-security";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "This password change could not be verified." }, { status: 403 });
  }
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Owner authentication is required." }, { status: 401 });
  }
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ error: "Password changes require the owner database to be configured." }, { status: 503 });
  }

  const accountKey = createHash("sha256").update(session.login).digest("hex");
  try {
    if (await isRateLimited(`admin-password-ip:${requestAddress(request)}`, 5, 15 * 60 * 1000)) {
      return NextResponse.json({ error: "Too many password changes. Please try again later." }, { status: 429 });
    }
    if (await isRateLimited(`admin-password-account:${accountKey}`, 5, 15 * 60 * 1000)) {
      return NextResponse.json({ error: "Too many password changes. Please try again later." }, { status: 429 });
    }
  } catch (error: unknown) {
    if (!(error instanceof RateLimitUnavailableError)) throw error;
    console.error("Could not check the password-change rate limit.", error);
    return NextResponse.json({ error: "Password changes are temporarily unavailable. Please try again shortly." }, { status: 503 });
  }

  const body = await readJsonBody(request, 8 * 1024);
  if (!body.ok) {
    return NextResponse.json({ error: body.error }, { status: body.status });
  }
  const parsed = passwordChangeSchema.safeParse(body.value);
  if (!parsed.success) {
    return NextResponse.json({ error: "Use a new password with at least 12 characters." }, { status: 400 });
  }

  let passwordState: AdminPasswordState;
  try {
    passwordState = await getAdminPasswordState();
  } catch (error: unknown) {
    console.error("Could not load the current owner password.", error);
    return NextResponse.json({ error: "Password changes are temporarily unavailable." }, { status: 503 });
  }
  if (!/^\$2[aby]\$\d{2}\$[./A-Za-z0-9]{53}$/.test(passwordState.passwordHash)) {
    return NextResponse.json({ error: "The configured owner password is invalid." }, { status: 503 });
  }

  let currentPasswordMatches: boolean;
  try {
    currentPasswordMatches = await bcrypt.compare(parsed.data.currentPassword, passwordState.passwordHash);
  } catch (error: unknown) {
    console.error("Could not verify the current owner password.", error);
    return NextResponse.json({ error: "Password changes are temporarily unavailable." }, { status: 503 });
  }
  if (!currentPasswordMatches) {
    return NextResponse.json({ error: "The current password is incorrect." }, { status: 401 });
  }
  let reusesCurrentPassword: boolean;
  try {
    reusesCurrentPassword = await bcrypt.compare(parsed.data.newPassword, passwordState.passwordHash);
  } catch (error: unknown) {
    console.error("Could not validate the proposed owner password.", error);
    return NextResponse.json({ error: "Password changes are temporarily unavailable." }, { status: 503 });
  }
  if (reusesCurrentPassword) {
    return NextResponse.json({ error: "Choose a password different from your current password." }, { status: 400 });
  }

  try {
    const newPasswordHash = await bcrypt.hash(parsed.data.newPassword, 12);
    await saveAdminPasswordHash(newPasswordHash);
  } catch (error: unknown) {
    console.error("Could not save the new owner password hash.", error);
    return NextResponse.json({ error: "The new password could not be saved." }, { status: 500 });
  }

  const response = NextResponse.json({ success: true }, { headers: { "Cache-Control": "no-store" } });
  response.cookies.set(SESSION_COOKIE, "", { ...getSessionCookieOptions(), maxAge: 0 });
  return response;
}
