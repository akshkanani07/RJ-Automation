"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { trackCallIntent, type CallIntentSource } from "@/lib/conversion-events";

type TrackedLinkProps = {
  href: string;
  source: CallIntentSource;
  external?: boolean;
  className: string;
  children: ReactNode;
};

export function TrackedLink({ href, source, external = false, className, children }: TrackedLinkProps) {
  function handleClick() {
    trackCallIntent(source);
  }

  if (external) {
    return <a href={href} target="_blank" rel="noreferrer" onClick={handleClick} className={className}>{children}</a>;
  }
  return <Link href={href} onClick={handleClick} className={className}>{children}</Link>;
}
