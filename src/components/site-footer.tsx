import Link from "next/link";
import { site, serviceList } from "@/lib/site";
import { WhatsAppButton } from "@/components/whatsapp-button";
import type { PublicSiteSettings } from "@/lib/site-settings";
import { BrandMark } from "@/components/brand-mark";

export function SiteFooter({ settings }: { settings: PublicSiteSettings }) {
  const year = new Date().getFullYear();

  return (
    <footer className="dark-surface overflow-hidden">
      <div className="section-wrap py-16 md:py-20">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-[1.4fr_1fr_0.8fr_1fr] md:gap-10">
          <div className="max-w-sm">
            <BrandMark dark />
            <p className="mt-5 max-w-xs text-sm leading-7 text-white/60">
              Thoughtful automation for the work that keeps your business moving. Built and supported by one hands-on partner.
            </p>
            <div className="mt-6 flex items-center gap-2.5">
              {site.socialLinks.map((social) => {
                if (!social.href) return null;
                return (
                  <a key={social.label} href={social.href} target="_blank" rel="noreferrer" aria-label={social.label} className="grid size-11 place-items-center rounded-full border border-white/15 text-white/70 transition-colors hover:border-emerald/60 hover:text-emerald">
                    <SocialIcon label={social.label} />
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
                <li key={service.title}><Link href={`/services/${service.slug}`} className="text-sm text-white/65 transition-colors hover:text-white">{service.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="eyebrow text-gold">Company</h2>
            <ul className="mt-5 space-y-3 text-sm text-white/65">
              <li><Link href="/about" className="transition-colors hover:text-white">About</Link></li>
              <li><Link href="/work" className="transition-colors hover:text-white">Work</Link></li>
              <li><Link href="/insights" className="transition-colors hover:text-white">Insights</Link></li>
              <li><Link href="/automation-roi" className="transition-colors hover:text-white">ROI calculator</Link></li>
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
        <div className="flex flex-col gap-4 pt-6 text-xs text-white/65 sm:flex-row sm:items-center sm:justify-between">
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

function SocialIcon({ label }: { label: (typeof site.socialLinks)[number]["label"] }) {
  if (label === "LinkedIn") {
    return (
      <svg viewBox="0 0 24 24" className="size-[17px]" fill="currentColor" aria-hidden="true">
        <path d="M5.15 8.55H2.1V21h3.05V8.55ZM3.63 7.13a1.77 1.77 0 1 0 0-3.54 1.77 1.77 0 0 0 0 3.54ZM21.9 13.86c0-3.75-2-5.5-4.67-5.5a4.03 4.03 0 0 0-3.63 1.99V8.55h-3.05V21h3.05v-6.16c0-1.62.31-3.19 2.32-3.19 1.98 0 2 1.86 2 3.3V21h3.05l.93-7.14Z" />
      </svg>
    );
  }
  if (label === "GitHub") {
    return (
      <svg viewBox="0 0 24 24" className="size-[17px]" fill="currentColor" aria-hidden="true">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 1.7 2.61 1.2 3.24.92.1-.72.39-1.2.71-1.48-2.47-.28-5.07-1.24-5.07-5.5 0-1.21.43-2.2 1.15-2.98-.12-.28-.5-1.41.11-2.94 0 0 .94-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.11-1.44 3.05-1.14 3.05-1.14.61 1.53.23 2.66.11 2.94.72.78 1.15 1.77 1.15 2.98 0 4.27-2.61 5.22-5.1 5.49.4.35.76 1.03.76 2.08v3.07c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    );
  }
  if (label === "Instagram") {
    return (
      <svg viewBox="0 0 24 24" className="size-[17px]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="size-[17px]" fill="currentColor" aria-hidden="true">
      <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.4L5.58 22H2.45l7.25-8.3L1.8 2h6.4l4.43 6.78L18.9 2Zm-1.1 18h1.73L7.28 3.9H5.42L17.8 20Z" />
    </svg>
  );
}
