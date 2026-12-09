"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { site, navigation } from "@/lib/site";
import { Button, buttonVariants } from "@/components/ui/button";
import { trackCallIntent } from "@/lib/conversion-events";
import { BrandMark } from "@/components/brand-mark";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [activeHomeSection, setActiveHomeSection] = useState<string | null>(null);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = ["services", "process"]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      () => {
        const activationStart = window.innerHeight * 0.35;
        const activationEnd = window.innerHeight * 0.45;
        const visibleSection = sections
          .filter((section) => {
            const bounds = section.getBoundingClientRect();
            return bounds.top <= activationEnd && bounds.bottom >= activationStart;
          })
          .sort((first, second) =>
            Math.abs(first.getBoundingClientRect().top - activationStart)
            - Math.abs(second.getBoundingClientRect().top - activationStart),
          )[0];
        setActiveHomeSection(visibleSection?.id ?? null);
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  function isActive(href: string) {
    const path = href.split("#")[0] || "/";
    if (pathname === "/") {
      const section = href.split("#")[1];
      return Boolean(section && section === activeHomeSection);
    }
    return pathname === path;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-ivory/85 backdrop-blur-xl">
      <div className="section-wrap flex h-[4.5rem] items-center justify-between gap-5">
        <BrandMark />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => {
            const active = isActive(item.href);
            return (
              <Link key={item.label} href={item.href} aria-current={active ? "page" : undefined} className={"inline-flex min-h-11 items-center text-sm font-medium transition-colors hover:text-ink " + (active ? "text-emerald-800" : "text-slate-600")}>
                {item.label}
              </Link>
            );
          })}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          {site.calUrl ? (
            <a href={site.calUrl} target="_blank" rel="noreferrer" onClick={() => trackCallIntent("header")} className={buttonVariants({ size: "default" }) + " h-11 gap-1.5 rounded-full px-4"}>
              Book a call <ArrowUpRight size={15} />
            </a>
          ) : (
            <Link href="/contact" onClick={() => trackCallIntent("header")} className={buttonVariants({ size: "default" }) + " h-11 gap-1.5 rounded-full px-4"}>
              Start a conversation <ArrowUpRight size={15} />
            </Link>
          )}
        </div>
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger render={<Button variant="outline" size="icon" className="size-11 rounded-full lg:hidden" aria-label="Open menu" />}>
            <Menu size={19} />
          </SheetTrigger>
          <SheetContent side="right" className="w-[min(88vw,380px)] border-l border-white/10 bg-ink px-6 text-white">
            <SheetHeader className="border-b border-white/10 px-0 py-5">
              <SheetTitle className="text-white">RJ Automation</SheetTitle>
              <SheetDescription className="text-white/60">Practical automation, built around your work.</SheetDescription>
            </SheetHeader>
            <nav className="flex flex-col gap-1 py-3" aria-label="Mobile navigation">
              {navigation.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                      key={item.label}
                      href={item.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={"min-h-11 rounded-xl px-3 py-3 text-base font-medium transition-colors hover:bg-white/10 hover:text-white " + (active ? "bg-white/10 text-white" : "text-white/85")}
                  >
                      {item.label}
                  </Link>
                );
              })}
            </nav>
            <div className="mt-4 flex flex-col gap-3">
              {site.calUrl ? (
                <a href={site.calUrl} target="_blank" rel="noreferrer" onClick={() => { trackCallIntent("mobile_menu"); setOpen(false); }} className={buttonVariants({ size: "lg" }) + " h-12 rounded-full"}>
                  Book a call
                </a>
              ) : (
                <Link href="/contact" onClick={() => { trackCallIntent("mobile_menu"); setOpen(false); }} className={buttonVariants({ size: "lg" }) + " h-12 rounded-full"}>
                  Start a conversation
                </Link>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
