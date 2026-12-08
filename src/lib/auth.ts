import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, verifySessionToken } from "@/lib/session-token";

export { createSessionToken, getSessionCookieOptions, SESSION_COOKIE, verifySessionToken } from "@/lib/session-token";

export async function getAdminSession(): Promise<{ login: string } | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  return verifySessionToken(token);
}

export async function requireAdmin(): Promise<{ login: string }> {
  const session = await getAdminSession();
  if (!session) redirect("/admin/login");
  return session;
}
