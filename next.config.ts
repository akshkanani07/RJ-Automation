import type { NextConfig } from "next";

if (process.env.NODE_ENV === "production") {
  const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  let validSiteUrl = false;
  if (configuredSiteUrl) {
    try {
      const parsed = new URL(configuredSiteUrl);
      const hostname = parsed.hostname.toLowerCase();
      validSiteUrl = parsed.protocol === "https:" && hostname !== "localhost" && !hostname.endsWith(".localhost");
    } catch {
      validSiteUrl = false;
    }
  }
  if (!validSiteUrl) {
    throw new Error("Set NEXT_PUBLIC_SITE_URL to the production HTTPS site URL before building or starting the production server.");
  }
}

const nextConfig: NextConfig = {
  async headers() {
    const isProduction = process.env.NODE_ENV === "production";
    const analyticsEnabled = process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === "true";
    const contentSecurityPolicy = [
      "default-src 'self'",
      `script-src 'self' 'unsafe-inline'${analyticsEnabled ? " https://va.vercel-scripts.com" : ""}${isProduction ? "" : " 'unsafe-eval'"}`,
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob: https:",
      "font-src 'self' data:",
      "connect-src 'self' https://*.vercel-insights.com https://*.sentry.io https://*.ingest.sentry.io https://*.ingest.us.sentry.io https://*.ingest.eu.sentry.io",
      "frame-src 'self' https://cal.com https://*.cal.com https://calendly.com https://*.calendly.com https://www.youtube-nocookie.com https://www.loom.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      ...(isProduction ? ["upgrade-insecure-requests"] : []),
    ].join("; ");

    return [{
      source: "/:path*",
      headers: [
        { key: "Content-Security-Policy", value: contentSecurityPolicy },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ...(isProduction ? [{
          key: "Strict-Transport-Security",
          value: "max-age=63072000; includeSubDomains; preload",
        }] : []),
      ],
    }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.public.blob.vercel-storage.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
