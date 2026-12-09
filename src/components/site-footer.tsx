import Link from "next/link";
import { site, serviceList } from "@/lib/site";
import { WhatsAppButton } from "@/components/whatsapp-button";
import type { PublicSiteSettings } from "@/lib/site-settings";

export function SiteFooter({ settings }: { settings: PublicSiteSettings }) {
  const year = new Date().getFullYear();

  return (
    <footer className="dark-surface overflow-hidden">
      <div className="section-wrap py-16 md:py-20">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-[1.4fr_1fr_0.8fr_1fr] md:gap-10">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-[13px] bg-emerald font-[family-name:var(--font-jakarta)] text-lg font-extrabold text-ink">RJ</span>
              <span className="font-[family-name:var(--font-jakarta)] text-lg font-bold tracking-tight">RJ Automation</span>
            </Link>
            <p className="mt-5 max-w-xs text-sm leading-7 text-white/60">
              Thoughtful automation for the work that keeps your business moving. Built and supported by one hands-on partner.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {site.socialLinks.filter((social) => social.href).map((social) => {
                return (
                  <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label} className="grid size-11 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-emerald/60 hover:text-emerald">
                    <span className="font-[family-name:var(--font-jakarta)] text-xs font-bold">{social.short}</span>
                  </a>
                );
              })}
              <WhatsAppButton size="sm" />
            </div>
          </div>
          <div>
            <h2 className="eyebrow text-gold">Services</h2>
            <ul className="mt-5 space-y-3">
              {serviceList.slice(0, 5).map((service) => (
                <li key={service.title}><Link href="/services" className="text-sm text-white/65 transition-colors hover:text-white">{service.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-gold">Company</h2>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              <li><Link href="/about" className="transition-colors hover:text-white">About</Link></li>
              <li><Link href="/work" className="transition-colors hover:text-white">Work</Link></li>
              <li><Link href="/insights" className="transition-colors hover:text-white">Insights</Link></li>
              <li><Link href="/contact" className="transition-colors hover:text-white">Contact</Link></li>
            </ul>
            <h2 className="eyebrow mt-8 text-gold">Legal</h2>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              <li><Link href="/terms" className="transition-colors hover:text-white">Terms & Conditions</Link></li>
              <li><Link href="/privacy" className="transition-colors hover:text-white">Privacy Policy</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-gold">Get in touch</h2>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              {settings.email && <li><a href={`mailto:${settings.email}`} className="break-all transition-colors hover:text-white">{settings.email}</a></li>}
              {settings.phone && <li><a href={`tel:${settings.phone.replace(/\s+/g, "")}`} className="transition-colors hover:text-white">{settings.phone}</a></li>}
              <li>{settings.location}</li>
            </ul>
          </div>
        </div>
        <div className="flex flex-col gap-4 pt-6 text-xs text-white/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {site.name}. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/terms" className="transition-colors hover:text-white/80">Terms</Link>
            <Link href="/privacy" className="transition-colors hover:text-white/80">Privacy</Link>
            <span>Independent · India</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
