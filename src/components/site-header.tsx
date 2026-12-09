"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ArrowUpRight, Menu } from "lucide-react";
import { site, navigation } from "@/lib/site";
import { Button, buttonVariants } from "@/components/ui/button";
import { trackCallIntent } from "@/lib/conversion-events";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

function BrandMark() {
  return (
    <Link href="/" className="flex items-center gap-2.5">
      <svg aria-hidden="true" viewBox="0 0 42 42" className="size-11">
        <rect x="1" y="1" width="40" height="40" rx="13" fill="#10b981" />
        <path d="M12 29V13h8.2c4.2 0 6.7 2.2 6.7 5.7 0 2.7-1.4 4.5-3.8 5.3L29 29h-5.2l-5-7.5h-2.3V29H12Zm4.5-11h3.4c1.7 0 2.5-.7 2.5-2s-.8-2-2.5-2h-3.4v4Z" fill="#0b1020" />
        <circle cx="31.5" cy="12.5" r="3" fill="#e7b65c" />
      </svg>
      <span className="leading-tight">
        <span className="block font-[family-name:var(--font-jakarta)] text-[0.94rem] font-bold tracking-tight text-ink">RJ Automation</span>
        <span className="block text-[0.64rem] font-medium tracking-wide text-slate-600">AI · WORKFLOWS · SOFTWARE</span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  function isActive(href: string, label: string) {
    const path = href.split("#")[0] || "/";
    if (path === "/") return pathname === "/" && label === "Services";
    return pathname === path;
  }

  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-ivory/85 backdrop-blur-xl">
      <div className="section-wrap flex h-[4.5rem] items-center justify-between gap-5">
        <BrandMark />
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link key={item.label} href={item.href} aria-current={isActive(item.href, item.label) ? "page" : undefined} className={"inline-flex min-h-11 items-center text-[0.83rem] font-medium transition-colors hover:text-ink " + (isActive(item.href, item.label) ? "text-emerald-800" : "text-slate-600")}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          {site.calUrl ? (
            <a href={site.calUrl} target="_blank" rel="noreferrer" onClick={() => trackCallIntent("header")} className={buttonVariants({ size: "default" }) + " h-11 gap-1.5 rounded-full px-4"}>
              Book a call <ArrowUpRight size={15} />
            </a>
          ) : (
            <Link href="/contact" onClick={() => trackCallIntent("header")} className={buttonVariants({ size: "default" }) + " h-11 gap-1.5 rounded-full px-4"}>
              Book a call <ArrowUpRight size={15} />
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
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={isActive(item.href, item.label) ? "page" : undefined}
                  className={"min-h-11 rounded-xl px-3 py-3 text-base font-medium transition-colors hover:bg-white/10 hover:text-white " + (isActive(item.href, item.label) ? "bg-white/10 text-white" : "text-white/85")}
                >
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-3">
              {site.calUrl ? (
                <a href={site.calUrl} target="_blank" rel="noreferrer" onClick={() => { trackCallIntent("mobile_menu"); setOpen(false); }} className={buttonVariants({ size: "lg" }) + " h-12 rounded-full"}>
                  Book a call
                </a>
              ) : (
                <Link href="/contact" onClick={() => { trackCallIntent("mobile_menu"); setOpen(false); }} className={buttonVariants({ size: "lg" }) + " h-12 rounded-full"}>
                  Book a call
                </Link>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
