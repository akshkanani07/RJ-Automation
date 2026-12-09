"use client";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { buildWhatsAppLink, type WhatsAppInquiry } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { trackWhatsAppInquiryStarted } from "@/lib/conversion-events";
import type { MouseEventHandler } from "react";

type WhatsAppButtonProps = {
  href?: string;
  message?: WhatsAppInquiry;
  size?: "sm" | "md" | "lg";
  appearance?: "icon" | "pill";
  className?: string;
  label?: string;
  type?: "button" | "submit";
  onClick?: MouseEventHandler<HTMLButtonElement>;
  ping?: boolean;
};

const sizes = {
  sm: "size-11 [&_svg]:size-5",
  md: "size-12 [&_svg]:size-6",
  lg: "size-14 [&_svg]:size-7",
};

export function WhatsAppButton({
  href,
  message,
  size = "md",
  appearance = "icon",
  className,
  label = appearance === "pill" ? "Chat on WhatsApp" : "Inquire on WhatsApp",
  type = "button",
  onClick,
  ping = false,
}: WhatsAppButtonProps) {
  const link = href ?? buildWhatsAppLink(message ?? { type: "general" });
  const usesNativeButton = type === "submit" || onClick !== undefined;
  const inquiryType = message?.type ?? "general";

  function handleClick(event: React.MouseEvent<HTMLButtonElement>) {
    if (type !== "submit") trackWhatsAppInquiryStarted(inquiryType);
    onClick?.(event);
  }

  const button = (
    <Button
      type={type}
      variant="default"
      size={appearance === "pill" ? "default" : "icon"}
      aria-label={label}
      className={cn(
        "relative isolate overflow-visible rounded-full bg-gradient-to-br from-whatsapp to-whatsapp-deep text-white shadow-lg shadow-whatsapp/30 transition duration-200 hover:-translate-y-0.5 hover:from-whatsapp hover:to-whatsapp-pressed hover:shadow-xl hover:shadow-whatsapp/45 focus-visible:ring-whatsapp/50",
        appearance === "pill" && "min-h-12 gap-2.5 px-5 text-sm font-semibold [&_svg]:size-5",
        appearance === "icon" && sizes[size],
        ping && "after:absolute after:inset-0 after:rounded-full after:border after:border-whatsapp/70 after:animate-ping after:content-['']",
        className,
      )}
      nativeButton={usesNativeButton}
      render={usesNativeButton ? undefined : <a href={link} target="_blank" rel="noopener noreferrer" />}
      onClick={handleClick}
    >
      <WhatsAppLogo />
      {appearance === "pill" && <span>Chat on WhatsApp</span>}
    </Button>
  );

  if (appearance === "pill") return button;

  return (
    <Tooltip>
      <TooltipTrigger render={button} />
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}

function WhatsAppLogo() {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.25a8.5 8.5 0 0 0-7.34 12.78L3.5 20.5l4.59-1.1A8.5 8.5 0 1 0 12 3.25Z"
        fill="white"
      />
      <path
        d="M9.1 8.15c-.25-.55-.5-.56-.74-.57h-.63c-.22 0-.58.08-.88.41-.3.33-1.14 1.11-1.14 2.72s1.17 3.16 1.34 3.38c.17.22 2.26 3.62 5.57 4.93 2.76 1.1 3.32.88 3.92.82.6-.06 1.94-.79 2.22-1.56.28-.77.28-1.43.2-1.57-.08-.14-.3-.22-.63-.39-.33-.17-1.94-.96-2.24-1.07-.3-.11-.52-.17-.74.17-.22.33-.85 1.07-1.04 1.29-.19.22-.39.25-.72.08-.33-.17-1.4-.52-2.67-1.65-.99-.88-1.66-1.96-1.85-2.3-.19-.33-.02-.51.14-.68.15-.15.33-.39.5-.58.17-.19.22-.33.33-.55.11-.22.06-.41-.03-.58-.08-.17-.73-1.79-1.02-2.44Z"
        fill="var(--whatsapp)"
        transform="translate(2.4 1.1) scale(.8)"
      />
    </svg>
  );
}
