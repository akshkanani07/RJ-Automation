import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import { site } from "@/lib/site";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { FloatingActions } from "@/components/floating-actions";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { serviceList } from "@/lib/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Thoughtful AI & workflow automation`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    siteName: site.name,
    title: `${site.name} | Thoughtful AI & workflow automation`,
    description: site.description,
    images: [{ url: "/opengraph-image" }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Thoughtful AI & workflow automation`,
    description: site.description,
    images: ["/opengraph-image"],
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.name,
      url: site.url,
      ...(site.email ? { email: site.email } : {}),
      telephone: site.phone,
      description: site.description,
      areaServed: { "@type": "Country", name: site.areaServed },
    },
    ...serviceList.map((service) => ({
      "@type": "Service",
      "@id": `${site.url}/#service-${service.icon}`,
      name: service.title,
      serviceType: service.title,
      provider: { "@id": `${site.url}/#organization` },
      areaServed: { "@type": "Country", name: site.areaServed },
      description: service.description,
    })),
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable} ${jetbrains.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col">
        <TooltipProvider delay={350}>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
          <SiteHeader />
          <main className="flex-1">{children}</main>
          <SiteFooter />
          <FloatingActions />
          <Toaster position="top-right" richColors />
          {process.env.NEXT_PUBLIC_VERCEL_ANALYTICS === "true" && <Analytics />}
        </TooltipProvider>
      </body>
    </html>
  );
}
