"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { usePathname } from "next/navigation";
import { useReducedMotion } from "framer-motion";
import { WhatsAppButton } from "@/components/whatsapp-button";

export function FloatingActions() {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [pastThreshold, setPastThreshold] = useState(false);
  const [footerVisible, setFooterVisible] = useState(false);
  const showBackToTop = pastThreshold && !footerVisible;

  useEffect(() => {
    const updateScrollState = () => setPastThreshold(window.scrollY > 400);
    updateScrollState();
    window.addEventListener("scroll", updateScrollState, { passive: true });

    const footer = document.querySelector("footer");
    const observer = footer
      ? new IntersectionObserver((entries) => setFooterVisible(entries.some((entry) => entry.isIntersecting)))
      : null;
    if (footer && observer) observer.observe(footer);

    return () => {
      window.removeEventListener("scroll", updateScrollState);
      observer?.disconnect();
    };
  }, [pathname]);

  return (
    <div
      className="fixed z-30 flex flex-col items-center gap-2"
      style={{
        bottom: "calc(env(safe-area-inset-bottom) + 1.25rem)",
        right: "calc(env(safe-area-inset-right) + 1rem)",
      }}
    >
      {pathname !== "/contact" && <WhatsAppButton size="md" ping />}
      <button
        type="button"
        aria-label="Back to top"
        aria-hidden={!showBackToTop}
        disabled={!showBackToTop}
        onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion ? "auto" : "smooth" })}
        className={`grid size-11 place-items-center rounded-full border border-white/20 bg-ink/90 text-white shadow-lg backdrop-blur focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald focus-visible:ring-offset-2 motion-safe:transition-[opacity,transform] motion-safe:duration-300 motion-reduce:transition-none ${showBackToTop ? "translate-y-0 opacity-100 hover:bg-ink" : "pointer-events-none translate-y-2 opacity-0"}`}
      >
        <ArrowUp size={17} />
      </button>
    </div>
  );
}
