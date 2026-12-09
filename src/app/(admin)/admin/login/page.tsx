import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { getAdminSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Owner sign in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ passwordChanged?: string }>;
}) {
  if (await getAdminSession()) redirect("/admin");
  const params = await searchParams;
  return (
    <section className="dark-surface grid min-h-[72vh] place-items-center px-5 py-16">
      <div className="w-full max-w-[440px] rounded-[1.75rem] border border-white/10 bg-white p-7 shadow-2xl sm:p-9">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">← RJ Automation</Link>
        <p className="eyebrow mt-8 text-violet">PRIVATE ADMIN</p>
        <h1 className="display-heading mt-3 text-3xl font-semibold text-ink">Owner sign in</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">Sign in with your owner phone number and password. There are no public accounts.</p>
        {params.passwordChanged === "1" && (
          <p role="status" className="mt-4 rounded-xl border border-emerald/20 bg-emerald/5 p-3 text-sm leading-6 text-emerald-950">
            Your password was updated and existing sessions were signed out. Sign in again with your new password.
          </p>
        )}
        <div className="mt-7"><LoginForm totpEnabled={Boolean(process.env.ADMIN_TOTP_SECRET?.trim())} /></div>
      </div>
    </section>
  );
}
