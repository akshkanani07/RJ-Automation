import { jwtVerify, SignJWT } from "jose";

export const SESSION_COOKIE = "rja_session";
const SESSION_TTL_SECONDS = 60 * 60 * 8;

function getSecret(): Uint8Array | null {
  const secret = process.env.AUTH_SECRET;
  if (!secret || secret.length < 32) return null;
  return new TextEncoder().encode(secret);
}

export async function createSessionToken(login: string, passwordVersion = 0): Promise<string> {
  const secret = getSecret();
  if (!secret) throw new Error("AUTH_SECRET must contain at least 32 characters.");
  if (!Number.isSafeInteger(passwordVersion) || passwordVersion < 0) {
    throw new Error("The owner password version is invalid.");
  }
  return new SignJWT({ role: "owner", passwordVersion })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(login.toLowerCase())
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(secret);
}

export async function verifySessionSignature(token: string): Promise<{ login: string; passwordVersion: number } | null> {
  const secret = getSecret();
  if (!secret) return null;
  try {
    const { payload } = await jwtVerify(token, secret, { algorithms: ["HS256"] });
    const login = typeof payload.sub === "string" ? payload.sub : null;
    const passwordVersion = payload.passwordVersion === undefined ? 0 : payload.passwordVersion;
    if (
      !login ||
      payload.role !== "owner" ||
      login !== process.env.ADMIN_LOGIN?.trim().toLowerCase() ||
      typeof passwordVersion !== "number" ||
      !Number.isSafeInteger(passwordVersion) ||
      passwordVersion < 0
    ) return null;
    return { login, passwordVersion };
  } catch {
    return null;
  }
}

export function getSessionCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
    path: "/",
    maxAge: SESSION_TTL_SECONDS,
  };
}
