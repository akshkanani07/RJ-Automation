import type { Metadata } from "next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PasswordChangeForm } from "@/components/admin/password-change-form";
import { requireAdmin } from "@/lib/auth";
import { PublicSiteSettingsForm } from "@/components/admin/public-site-settings-form";
import { getPublicSiteSettings } from "@/lib/site-settings";

export const metadata: Metadata = {
  title: "Owner settings",
  robots: { index: false, follow: false },
};

export default async function AdminSettingsPage() {
  await requireAdmin();
  const settings = await getPublicSiteSettings();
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
        <Card className="mt-6 rounded-2xl border-ink/8 bg-white shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg text-ink">Public site content</CardTitle>
            <p className="text-sm leading-6 text-slate-600">These values are stored in PostgreSQL and used by the contact page, footer, legal pages, and about copy. When no saved row is available, the site falls back to the defaults in <code>src/lib/site.ts</code>.</p>
          </CardHeader>
          <CardContent>
            {process.env.DATABASE_URL ? (
              <PublicSiteSettingsForm initialSettings={settings} />
            ) : (
              <p role="alert" className="rounded-xl border border-gold/50 bg-[#fff9eb] p-4 text-sm leading-6 text-[#70521c]">
                Public settings are currently using their safe defaults. Configure PostgreSQL and apply the latest migration to save edits.
              </p>
            )}
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
