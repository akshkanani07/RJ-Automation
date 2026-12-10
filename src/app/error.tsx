"use client";

import { useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp-button";
import { getSentryClient } from "@/lib/sentry-client";

export default function ErrorPage({
  error,
  retry,
}: {
  error: Error & { digest?: string };
  retry: () => void;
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
          <Button onClick={retry}>Try again</Button>
          <WhatsAppButton appearance="pill" />
        </div>
        <nav aria-label="Helpful pages" className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium text-white/85">
          <Link className="inline-flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline" href="/services">Services</Link>
          <Link className="inline-flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline" href="/work">Work</Link>
          <Link className="inline-flex min-h-11 items-center underline-offset-4 hover:text-white hover:underline" href="/contact">Contact</Link>
        </nav>
      </div>
    </section>
  );
}
