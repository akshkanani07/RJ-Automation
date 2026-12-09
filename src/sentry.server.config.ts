import * as Sentry from "@sentry/nextjs";
import { sentryDataCollection } from "./lib/sentry-data";

Sentry.init({
  dsn: process.env.SENTRY_DSN,
  environment: process.env.NODE_ENV,
  dataCollection: sentryDataCollection,
});
