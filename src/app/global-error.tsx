"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { getSentryClient } from "@/lib/sentry-client";
import "./globals.css";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    void getSentryClient()?.then((sentry) => {
      sentry.captureException(error, { tags: { source: "global-error" } });
    });
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen bg-ink text-white">
        <main className="dark-surface flex min-h-screen flex-col items-center justify-center px-6 py-24 text-center">
          <p className="eyebrow text-gold">A TEMPORARY INTERRUPTION</p>
          <h1 className="display-heading mt-5 max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">
            Something did not load as expected.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-7 text-white/70">
            You can retry this page or return to the RJ Automation home page.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button onClick={reset}>Try again</Button>
            <Link
              href="/"
              className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 text-sm font-medium text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald"
            >
              Return home
            </Link>
            <WhatsAppButton appearance="pill" />
          </div>
        </main>
      </body>
    </html>
  );
}
