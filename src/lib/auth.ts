import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getAdminPasswordVersion } from "@/lib/admin-credentials";
import { SESSION_COOKIE, verifySessionSignature } from "@/lib/session-token";

export { createSessionToken, getSessionCookieOptions, SESSION_COOKIE } from "@/lib/session-token";

export async function getAdminSession(): Promise<{ login: string } | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function verifySessionToken(token: string): Promise<{ login: string } | null> {
  const session = await verifySessionSignature(token);
  if (!session) return null;
  const currentPasswordVersion = await getAdminPasswordVersion();
  if (session.passwordVersion !== currentPasswordVersion) return null;
  return { login: session.login };
}

export async function requireAdmin(): Promise<{ login: string }> {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}
