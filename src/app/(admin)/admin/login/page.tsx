import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { LoginForm } from "@/components/admin/login-form";
import { getAdminSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Owner sign in",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  if (await getAdminSession()) redirect("/admin");
  return (
    <section className="dark-surface grid min-h-[72vh] place-items-center px-5 py-16">
      <div className="w-full max-w-[440px] rounded-[1.75rem] border border-white/10 bg-white p-7 shadow-2xl sm:p-9">
        <Link href="/" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">← RJ Automation</Link>
        <p className="eyebrow mt-8 text-violet">PRIVATE ADMIN</p>
        <h1 className="display-heading mt-3 text-3xl font-semibold text-ink">Owner sign in</h1>
        <p className="mt-3 text-sm leading-6 text-slate-600">Sign in with your owner phone number and password. There are no public accounts.</p>
        <div className="mt-7"><LoginForm /></div>
      </div>
    </section>
  );
}
