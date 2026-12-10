import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import {
  ArrowLeft,
  ArrowUpRight,
  FileText,
  FolderKanban,
  LockKeyhole,
  MessageSquareText,
  ShieldCheck,
} from "lucide-react";
import { LoginForm } from "@/components/admin/login-form";
import { getAdminSession } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Owner sign in",
  robots: { index: false, follow: false },
};

const workspaceAreas = [
  { icon: FolderKanban, label: "Projects & case studies" },
  { icon: MessageSquareText, label: "Client inquiries" },
  { icon: FileText, label: "Site content & settings" },
];

export default async function AdminLoginPage({
  searchParams,
}: {
  searchParams: Promise<{ passwordChanged?: string }>;
}) {
  if (await getAdminSession()) redirect("/admin");
  const params = await searchParams;

  return (
    <section aria-label="Owner sign in" className="relative min-h-screen overflow-hidden bg-ivory px-4 py-5 text-ink sm:px-6 sm:py-8 lg:grid lg:place-items-center lg:px-8">
      <div aria-hidden="true" className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-emerald/10 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -bottom-48 -left-32 size-[32rem] rounded-full bg-violet/10 blur-3xl" />

      <div className="relative mx-auto w-full max-w-6xl">
        <header className="mb-5 flex items-center justify-between gap-4 sm:mb-8">
          <Link href="/" className="inline-flex min-h-11 items-center gap-3 rounded-xl text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-4">
            <span className="grid size-10 place-items-center rounded-xl bg-ink font-[family-name:var(--font-jakarta)] text-sm font-bold tracking-tight text-white shadow-lg shadow-ink/15">RJ</span>
            <span className="font-[family-name:var(--font-jakarta)] text-sm font-bold sm:text-base">RJ Automation</span>
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full px-3 text-sm font-semibold text-slate-600 transition-colors hover:bg-white hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald sm:px-4"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Back to website</span>
            <span className="sm:hidden">Website</span>
          </Link>
        </header>

        <div className="grid overflow-hidden rounded-[1.75rem] border border-ink/10 bg-white shadow-[0_32px_100px_-48px_rgba(11,16,32,0.35)] lg:min-h-[630px] lg:grid-cols-[1fr_0.92fr]">
          <aside className="dark-surface relative flex min-h-56 flex-col justify-between overflow-hidden p-6 text-white sm:p-9 lg:min-h-full lg:p-12">
            <div aria-hidden="true" className="pointer-events-none absolute -right-20 top-10 size-64 rounded-full border border-white/10 sm:size-80" />
            <div aria-hidden="true" className="pointer-events-none absolute -right-8 top-24 size-44 rounded-full border border-emerald/25 sm:right-0 sm:top-28 sm:size-56" />

            <div className="relative">
              <div className="inline-flex min-h-9 items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-3 text-xs font-medium text-white/85">
                <ShieldCheck size={15} className="text-emerald-300" aria-hidden="true" />
                Private owner workspace
              </div>
              <h1 className="display-heading mt-7 max-w-lg text-3xl font-semibold leading-tight text-white sm:mt-10 sm:text-4xl lg:text-[2.75rem]">
                Good to have you back.
              </h1>
              <p className="mt-4 max-w-md text-sm leading-6 text-white/70 sm:text-base sm:leading-7">
                Sign in to manage your projects, respond to inquiries, and keep your site content up to date.
              </p>
            </div>

            <div className="relative mt-7 hidden rounded-2xl border border-white/10 bg-white/[0.06] p-5 sm:block lg:mt-12">
              <p className="eyebrow text-[0.6875rem] text-white/55">YOUR WORKSPACE</p>
              <ul className="mt-4 grid gap-3 sm:grid-cols-1 xl:grid-cols-3">
                {workspaceAreas.map(({ icon: Icon, label }) => (
                  <li key={label} className="flex items-center gap-2.5 text-xs font-medium text-white/85">
                    <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/10 text-emerald-200">
                      <Icon size={15} aria-hidden="true" />
                    </span>
                    {label}
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          <section aria-labelledby="login-heading" className="flex items-center px-6 py-8 sm:px-10 sm:py-11 lg:px-12 lg:py-14">
            <div className="mx-auto w-full max-w-md">
              <div className="mb-7 grid size-12 place-items-center rounded-2xl bg-emerald/10 text-emerald-900 ring-1 ring-emerald/15">
                <LockKeyhole size={21} aria-hidden="true" />
              </div>
              <p className="eyebrow text-emerald-800">OWNER ACCESS</p>
              <h2 id="login-heading" className="display-heading mt-2 text-3xl font-semibold tracking-tight text-ink sm:text-[2.125rem]">
                Sign in to continue
              </h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                Use your owner phone number and password to open the admin workspace.
              </p>

              {params.passwordChanged === "1" && (
                <p role="status" className="mt-5 rounded-xl border border-emerald/20 bg-emerald/5 p-4 text-sm leading-6 text-emerald-950">
                  Your password was updated and existing sessions were signed out. Sign in with your new password.
                </p>
              )}

              <div className="mt-7">
                <LoginForm totpEnabled={Boolean(process.env.ADMIN_TOTP_SECRET?.trim())} />
              </div>

              <div className="mt-7 flex items-start gap-3 border-t border-ink/8 pt-5">
                <ShieldCheck size={17} className="mt-0.5 shrink-0 text-emerald-800" aria-hidden="true" />
                <p className="text-xs leading-5 text-slate-600">
                  This sign-in is for the site owner. There are no public admin accounts.
                </p>
              </div>
              <Link href="/" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-emerald-900 underline-offset-4 hover:underline focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald sm:hidden">
                Visit the public website <ArrowUpRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>
        </div>

        <p className="mt-5 text-center text-xs text-slate-600">RJ Automation · Owner workspace</p>
      </div>
    </section>
  );
}
