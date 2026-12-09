import { ArrowDown, ArrowRight, Check, CircleHelp, MessageSquareText, Sparkles } from "lucide-react";

function IllustrationLabel() {
  return (
    <span className="absolute right-3 top-3 z-10 rounded-full border border-ink/10 bg-white/90 px-2.5 py-1.5 text-xs font-semibold text-slate-600 shadow-sm">
      Illustration
    </span>
  );
}

export function WhatsAppChatMockup({ className = "" }: { className?: string }) {
  return (
    <div role="img" aria-label="Illustrative chat interface showing a question routed to a human for review" className={`relative mx-auto w-full max-w-[500px] overflow-hidden rounded-3xl border border-white/70 bg-white p-3 shadow-[0_25px_70px_rgba(11,16,32,0.18)] sm:p-5 ${className}`}>
      <IllustrationLabel />
      <div aria-hidden="true" className="overflow-hidden rounded-[1.25rem] border border-ink/8 bg-[#f7f8fb]">
        <div className="flex items-center gap-3 border-b border-ink/8 bg-white p-4 pr-28">
          <span className="grid size-10 shrink-0 place-items-center rounded-full bg-emerald/12 text-emerald-800"><MessageSquareText size={19} /></span>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">Conversation flow</p>
            <p className="text-xs text-slate-600">Example interface</p>
          </div>
        </div>
        <div className="space-y-3 p-4 sm:p-5">
          <div className="max-w-[86%] rounded-2xl rounded-tl-md border border-ink/5 bg-white px-3.5 py-3 text-xs leading-5 text-slate-700 shadow-sm">
            Could you help me with a request?
          </div>
          <div className="ml-auto max-w-[88%] rounded-2xl rounded-tr-md bg-[#e6f5ee] px-3.5 py-3 text-xs leading-5 text-ink">
            I can gather the details and ask a person to confirm the next step.
          </div>
          <div className="flex items-center gap-2 rounded-xl border border-violet/15 bg-violet/[0.05] px-3 py-2.5 text-xs font-medium text-violet-900">
            <CircleHelp size={15} className="shrink-0" />
            Human review when details are unclear
          </div>
        </div>
        <div className="flex items-center gap-2 border-t border-ink/8 bg-white p-3">
          <div className="h-9 min-w-0 flex-1 rounded-full bg-mist" />
          <span className="grid size-9 shrink-0 place-items-center rounded-full bg-emerald text-ink"><ArrowRight size={15} /></span>
        </div>
      </div>
    </div>
  );
}

export function WorkflowCanvasMockup({ className = "" }: { className?: string }) {
  const nodes = [
    { title: "New request", detail: "Capture key details", icon: MessageSquareText, style: "left-[5%] top-[25%]" },
    { title: "Check details", detail: "Validate the input", icon: Sparkles, style: "right-[5%] top-[14%]" },
    { title: "Human review", detail: "Confirm next step", icon: Check, style: "left-[30%] bottom-[10%]" },
  ];

  return (
    <div role="img" aria-label="Illustrative workflow canvas connecting a request, validation, and human review" className={`relative mx-auto aspect-[1.16/1] w-full max-w-[560px] overflow-hidden rounded-3xl border border-white/15 bg-[#111a3a] p-4 shadow-[0_30px_90px_rgba(11,16,32,0.45)] sm:p-7 ${className}`}>
      <IllustrationLabel />
      <div aria-hidden="true" className="absolute inset-0 opacity-25 [background-image:radial-gradient(rgb(255_255_255/35%)_1px,transparent_1px)] [background-size:22px_22px]" />
      <div aria-hidden="true" className="absolute left-[28%] top-[12%] size-[60%] rounded-full bg-emerald/15 blur-3xl" />
      <svg aria-hidden="true" viewBox="0 0 560 480" className="absolute inset-0 size-full">
        <defs>
          <linearGradient id="workflow-mockup-flow" x1="70" y1="120" x2="470" y2="380" gradientUnits="userSpaceOnUse">
            <stop stopColor="#10B981" />
            <stop offset=".55" stopColor="#7C3AED" />
            <stop offset="1" stopColor="#E7B65C" />
          </linearGradient>
        </defs>
        <path d="M120 170C230 170 190 300 310 300S390 170 485 170M195 390C275 390 260 290 310 290" fill="none" stroke="url(#workflow-mockup-flow)" strokeWidth="3" strokeDasharray="8 10" strokeLinecap="round" />
      </svg>
      <div aria-hidden="true" className="absolute inset-0">
        {nodes.map(({ title, detail, icon: Icon, style }) => (
          <div key={title} className={`absolute z-10 w-[46%] rounded-2xl border border-white/15 bg-[#192443]/95 p-3 shadow-xl backdrop-blur-md sm:w-[42%] sm:p-4 ${style}`}>
            <span className="grid size-8 place-items-center rounded-xl bg-white/10 text-emerald"><Icon size={16} /></span>
            <p className="mt-2 truncate text-xs font-semibold text-white sm:text-sm">{title}</p>
            <p className="mt-1 truncate text-xs text-white/65">{detail}</p>
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="absolute left-1/2 top-[48%] z-20 grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-2xl border border-white/15 bg-white/10 text-gold shadow-xl backdrop-blur-md sm:size-14">
        <ArrowDown size={20} />
      </div>
    </div>
  );
}

export function DashboardMockup({ className = "" }: { className?: string }) {
  return (
    <div role="img" aria-label="Illustrative operations dashboard with placeholder indicators and review rows" className={`relative mx-auto w-full max-w-[560px] overflow-hidden rounded-3xl border border-ink/8 bg-white p-3 shadow-[0_25px_70px_rgba(11,16,32,0.14)] sm:p-5 ${className}`}>
      <IllustrationLabel />
      <div aria-hidden="true" className="overflow-hidden rounded-[1.2rem] border border-ink/8 bg-[#fbfcfe]">
        <div className="flex items-center justify-between gap-3 border-b border-ink/8 bg-white px-4 py-4 pr-28">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-ink">Operations overview</p>
            <p className="mt-1 text-xs text-slate-600">Example workspace</p>
          </div>
          <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-violet/10 text-violet"><Sparkles size={16} /></span>
        </div>
        <div className="grid grid-cols-3 gap-2 p-3 sm:gap-3 sm:p-4">
          {["Open items", "Needs review", "Next action"].map((label, index) => (
            <div key={label} className="min-w-0 rounded-xl border border-ink/8 bg-white p-2.5 sm:p-3">
              <p className="truncate text-xs text-slate-600">{label}</p>
              <p className="mt-2 text-lg font-semibold text-ink">{index === 1 ? "—" : "···"}</p>
              <span className={`block h-1 w-2/3 rounded-full ${index === 1 ? "bg-gold/75" : "bg-emerald/45"}`} />
            </div>
          ))}
        </div>
        <div className="px-3 pb-3 sm:px-4 sm:pb-4">
          <div className="grid grid-cols-[1.2fr_0.8fr_0.7fr] gap-2 border-b border-ink/8 px-2 py-2 text-xs font-medium text-slate-600">
            <span>Example item</span><span>Owner</span><span>Status</span>
          </div>
          {[0, 1, 2].map((row) => (
            <div key={row} className="grid grid-cols-[1.2fr_0.8fr_0.7fr] items-center gap-2 border-b border-ink/5 px-2 py-3 last:border-0">
              <span className="h-2 w-4/5 rounded-full bg-ink/12" />
              <span className="h-2 w-3/4 rounded-full bg-ink/8" />
              <span className={`inline-flex w-fit rounded-full px-2 py-1 text-xs ${row === 1 ? "bg-gold/15 text-[#805b1c]" : "bg-emerald/10 text-emerald-800"}`}>{row === 1 ? "Review" : "Ready"}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ServiceMockup({ slug }: { slug: string }) {
  if (["ai-assistants-chatbots", "whatsapp-email-automation"].includes(slug)) {
    return <WhatsAppChatMockup />;
  }
  if (["data-spreadsheet-automation", "crm-erp-integration", "custom-internal-tools"].includes(slug)) {
    return <DashboardMockup />;
  }
  return <WorkflowCanvasMockup />;
}
