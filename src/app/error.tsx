"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { getSentryClient } from "@/lib/sentry-client";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    void getSentryClient()?.then((sentry) => {
      sentry.captureException(error, { tags: { source: "app-error" } });
    });
  }, [error]);

  return (
    <section className="dark-surface grid min-h-[65vh] place-items-center px-6 py-20 text-center">
      <div className="max-w-xl">
        <p className="eyebrow text-gold">A TEMPORARY INTERRUPTION</p>
        <h1 className="display-heading mt-5 text-4xl font-semibold text-white sm:text-5xl">Something did not load as expected.</h1>
        <p className="mt-5 text-base leading-7 text-white/70">Try again, or return to the RJ Automation home page.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button onClick={reset}>Try again</Button>
          <Link href="/" className="inline-flex min-h-11 items-center rounded-full border border-white/20 px-5 text-sm font-medium text-white hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald">Return home</Link>
          <WhatsAppButton appearance="pill" />
        </div>
      </div>
    </section>
  );
}
