import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PasswordChangeForm } from "@/components/admin/password-change-form";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = {
  title: "Owner settings",
  robots: { index: false, follow: false },
};

export default async function AdminSettingsPage() {
  await requireAdmin();
  return (
    <section className="min-h-[75vh] bg-mist px-4 py-8 sm:px-7 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow text-emerald-800">OWNER WORKSPACE</p>
        <h1 className="display-heading mt-3 text-3xl font-semibold text-ink">Account settings</h1>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600">
          Update your sign-in password. Saving a new password signs out every active session, including this one.
        </p>
        <Card className="mt-8 rounded-2xl border-ink/8 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg text-ink">Change owner password</CardTitle>
          </CardHeader>
          <CardContent>
            {process.env.DATABASE_URL ? (
              <PasswordChangeForm />
            ) : (
              <p role="alert" className="rounded-xl border border-gold/50 bg-[#fff9eb] p-4 text-sm leading-6 text-[#70521c]">
                Password changes need a configured PostgreSQL database and the latest Prisma migrations.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
