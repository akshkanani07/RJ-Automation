"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, FileText, FolderKanban, MessageSquare, Settings, Star } from "lucide-react";
import { LogoutButton } from "@/components/admin/logout-button";
import { cn } from "@/lib/utils";

const adminNavigation = [
  { label: "Dashboard", href: "/admin", icon: BarChart3, exact: true },
  { label: "Projects", href: "/admin#projects", icon: FolderKanban },
  { label: "Inquiries", href: "/admin/inquiries", icon: MessageSquare },
  { label: "Testimonials", href: "/admin/testimonials", icon: Star },
  { label: "Insights", href: "/admin/posts", icon: FileText },
  { label: "Settings", href: "/admin/settings", icon: Settings },
] as const;

export function AdminShell({ children }: Readonly<{ children: React.ReactNode }>) {
  const pathname = usePathname();
  const isLoginPage = pathname === "/admin/login";

  if (isLoginPage) {
    return <main id="main-content" tabIndex={-1} className="min-h-screen">{children}</main>;
  }

  return (
    <div className="min-h-screen bg-mist lg:grid lg:grid-cols-[250px_1fr]">
      <a href="#main-content" className="sr-only z-50 rounded-lg bg-white px-4 py-3 text-sm font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:outline-none focus:ring-2 focus:ring-emerald">
        Skip to content
      </a>
      <aside className="hidden border-r border-ink/8 bg-white p-5 lg:flex lg:flex-col">
        <Link href="/admin" className="font-[family-name:var(--font-jakarta)] text-lg font-bold text-ink">RJ Automation</Link>
        <p className="eyebrow mt-1 text-[0.65rem] text-slate-500">OWNER WORKSPACE</p>
        <nav aria-label="Admin navigation" className="mt-8 space-y-1">
          {adminNavigation.map(({ label, href, icon: Icon }) => {
            const active = href === "/admin"
              ? pathname === "/admin"
              : !href.includes("#") && pathname === href;
            return (
              <Link
                key={label}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex min-h-11 items-center gap-3 rounded-xl px-3 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald",
                  active ? "bg-emerald/10 text-emerald-900" : "text-slate-600 hover:bg-mist hover:text-ink",
                )}
              >
                <Icon size={17} />{label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto border-t border-ink/8 pt-4"><LogoutButton /></div>
      </aside>
      <div className="min-w-0">
        <header className="flex min-h-14 items-center justify-between border-b border-ink/8 bg-white px-4 sm:px-6 lg:hidden">
          <Link href="/admin" className="font-[family-name:var(--font-jakarta)] font-bold text-ink">RJ Automation · Admin</Link>
          <LogoutButton />
        </header>
        <main id="main-content" tabIndex={-1} className="min-w-0">{children}</main>
      </div>
    </div>
  );
}
