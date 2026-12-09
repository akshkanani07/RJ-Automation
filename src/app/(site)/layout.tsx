import { FloatingActions } from "@/components/floating-actions";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { serviceList, site } from "@/lib/site";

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

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="flex min-h-screen flex-col">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
      <a href="#main-content" className="sr-only z-50 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:outline-none focus:ring-2 focus:ring-emerald">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
      <SiteFooter />
      <FloatingActions />
    </div>
  );
}
