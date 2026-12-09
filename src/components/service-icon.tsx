import {
  Bot,
  Braces,
  ChartNoAxesCombined,
  Database,
  MessageCircle,
  Workflow,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { serviceList } from "@/lib/site";

type ServiceIconName = (typeof serviceList)[number]["icon"];

const icons: Record<ServiceIconName, LucideIcon> = {
  workflow: Workflow,
  bot: Bot,
  message: MessageCircle,
  target: ChartNoAxesCombined,
  table: Database,
  layers: Braces,
  code: Zap,
};

export function ServiceIcon({ icon }: { icon: ServiceIconName }) {
  const Icon = icons[icon];

  return (
    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[#e6f5ee] text-emerald-800">
      <Icon size={22} strokeWidth={1.8} aria-hidden="true" />
    </span>
  );
}
