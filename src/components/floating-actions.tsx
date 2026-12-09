"use client";

import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { WhatsAppButton } from "@/components/whatsapp-button";

export function FloatingActions() {
  const pathname = usePathname();

  return (
    <div className="fixed bottom-5 right-4 z-30 flex flex-col items-center gap-2 sm:bottom-7 sm:right-7">
      {pathname !== "/contact" && <WhatsAppButton size="md" />}
      <button
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="grid size-11 place-items-center rounded-full border border-white/20 bg-ink/90 text-white shadow-lg backdrop-blur transition-colors hover:bg-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2"
      >
        <ArrowUp size={17} />
      </button>
    </div>
  );
}
