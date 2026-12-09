import { sentryDataCollection } from "./sentry-data";

let client: Promise<typeof import("@sentry/nextjs")> | undefined;

export function getSentryClient() {
  const dsn = process.env.NEXT_PUBLIC_SENTRY_DSN;
  if (!dsn) return undefined;

  client ??= import("@sentry/nextjs").then((sentry) => {
    sentry.init({
      dsn,
      environment: process.env.NODE_ENV,
      dataCollection: sentryDataCollection,
    });
    return sentry;
  });

  return client;
}
