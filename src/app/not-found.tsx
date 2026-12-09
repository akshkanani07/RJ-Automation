import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { WhatsAppButton } from "@/components/whatsapp-button";

export default function NotFound() {
  return (
    <section className="dark-surface grid min-h-[65vh] place-items-center px-6 py-24 text-center">
      <div className="max-w-xl">
        <p className="eyebrow text-gold">404 / PAGE NOT FOUND</p>
        <h1 className="display-heading mt-5 text-5xl font-semibold text-white sm:text-6xl">That path went quiet.</h1>
        <p className="mt-5 text-base leading-7 text-white/65">The page may have moved, or the link may be out of date. Let’s get you back to something useful.</p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link href="/" className={buttonVariants({ size: "lg" }) + " h-12 gap-2 rounded-full px-6"}><ArrowLeft size={16} /> Back home</Link>
          <WhatsAppButton appearance="pill" size="lg" />
        </div>
      </div>
    </section>
  );
}
