import * as Sentry from "@sentry/nextjs";

// DSN is public by design (ships in client bundles); env var allows per-deploy override.
const DSN =
  process.env.NEXT_PUBLIC_SENTRY_DSN ||
  "https://3042ade60e45504cc248225a20382f93@o4512112704028672.ingest.us.sentry.io/4512616361426944";

Sentry.init({
  dsn: DSN,
  environment: process.env.VERCEL_ENV || (process.env.NODE_ENV === "production" ? "production" : "development"),
  // Errors only — performance tracing disabled to keep quota usage minimal.
  tracesSampleRate: 0,
  // v11 privacy group — equivalent of the old sendDefaultPii:false
  dataCollection: { userInfo: false, cookies: false },
});
