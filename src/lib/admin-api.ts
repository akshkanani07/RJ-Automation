import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { isRateLimited, RateLimitUnavailableError, requestAddress } from "@/lib/rate-limit";
import { isSameOriginRequest } from "@/lib/request-security";

export async function authorizeAdminMutation(
  request: Request,
  key: string,
  limit = 60,
  windowMs = 60 * 60 * 1000,
): Promise<NextResponse | null> {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "This request could not be verified." }, { status: 403 });
  }
  if (!await getAdminSession()) {
    return NextResponse.json({ error: "Owner authentication is required." }, { status: 401 });
  }
  try {
    if (await isRateLimited(`${key}:${requestAddress(request)}`, limit, windowMs)) {
      return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });
    }
  } catch (error: unknown) {
    if (!(error instanceof RateLimitUnavailableError)) throw error;
    console.error(`Could not check the ${key} rate limit.`, error);
    return NextResponse.json({ error: "This action is temporarily unavailable. Please try again shortly." }, { status: 503 });
  }
  return null;
}

export async function authorizeAdminRead(
  request: Request,
  key: string,
  limit = 20,
  windowMs = 60 * 60 * 1000,
): Promise<NextResponse | null> {
  if (!await getAdminSession()) {
    return NextResponse.json({ error: "Owner authentication is required." }, { status: 401 });
  }
  try {
    if (await isRateLimited(`${key}:${requestAddress(request)}`, limit, windowMs)) {
      return NextResponse.json({ error: "Too many requests. Try again later." }, { status: 429 });
    }
  } catch (error: unknown) {
    if (!(error instanceof RateLimitUnavailableError)) throw error;
    console.error(`Could not check the ${key} rate limit.`, error);
    return NextResponse.json({ error: "This action is temporarily unavailable. Please try again shortly." }, { status: 503 });
  }
  return null;
}
