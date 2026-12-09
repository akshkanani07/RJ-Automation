"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Bot, Check, FileSpreadsheet, MessageCircle, Workflow } from "lucide-react";

const nodes = [
  { icon: FileSpreadsheet, label: "New enquiry", className: "left-0 top-[15%]" },
  { icon: Bot, label: "AI sorts the details", className: "right-0 top-[10%]" },
  { icon: Workflow, label: "Your workflow", className: "left-[16%] bottom-[10%]" },
  { icon: MessageCircle, label: "A human-ready reply", className: "right-[1%] bottom-[8%]" },
];

export function WorkflowVisual() {
  const reducedMotion = useReducedMotion();
  const shouldAnimate = reducedMotion === false;
  return (
    <div className="relative mx-auto aspect-[1.08/0.85] w-full max-w-[560px]" aria-label="Illustration of an enquiry moving through an AI-assisted business workflow">
      <div className="absolute inset-[9%] rounded-[36%] border border-white/10 bg-white/[0.035] shadow-[0_0_80px_rgba(16,185,129,0.12)]" />
      <div className="absolute inset-[19%] rounded-[34%] border border-dashed border-white/15" />
      <svg className="absolute inset-0 size-full" viewBox="0 0 560 440" fill="none" aria-hidden="true">
        <path d="M80 106C195 112 176 274 283 285C371 295 365 102 480 106" stroke="url(#flow)" strokeWidth="2" strokeDasharray="7 9" />
        <path d="M125 351C215 343 207 190 288 180C370 171 387 349 478 351" stroke="url(#flow)" strokeWidth="2" strokeDasharray="7 9" />
        <defs>
          <linearGradient id="flow" x1="80" y1="106" x2="480" y2="351" gradientUnits="userSpaceOnUse">
            <stop stopColor="#10B981" />
            <stop offset=".52" stopColor="#7C3AED" />
            <stop offset="1" stopColor="#E7B65C" />
          </linearGradient>
        </defs>
      </svg>
      <motion.div
        className="absolute left-1/2 top-1/2 z-10 grid size-32 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-[2rem] border border-white/15 bg-white/[0.09] shadow-2xl shadow-emerald/10 backdrop-blur-xl sm:size-40"
        animate={shouldAnimate ? { y: [0, -7, 0] } : undefined}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <div className="grid size-16 place-items-center rounded-2xl bg-emerald text-ink shadow-lg shadow-emerald/25 sm:size-[4.5rem]">
          <Workflow size={34} strokeWidth={1.7} />
        </div>
        <span className="mt-2 text-[0.62rem] font-semibold tracking-[0.16em] text-white/75">CONNECTED</span>
      </motion.div>
      {nodes.map(({ icon: Icon, label, className }, index) => (
        <motion.div
          key={label}
          className={`absolute z-20 flex items-center gap-2 rounded-2xl border border-white/10 bg-[#151e3b]/90 px-3 py-2.5 text-[0.65rem] font-medium text-white/85 shadow-xl backdrop-blur-xl sm:gap-3 sm:px-4 sm:py-3 sm:text-xs ${className}`}
          initial={shouldAnimate ? { opacity: 0, scale: 0.9 } : false}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: shouldAnimate ? 0.15 + index * 0.12 : 0 }}
        >
          <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-white/10 text-emerald sm:size-9"><Icon size={17} /></span>
          <span className="max-w-[7rem] leading-tight">{label}</span>
          {index === 3 && <Check size={14} className="text-emerald" />}
        </motion.div>
      ))}
      <span className="absolute left-[46%] top-[14%] size-2 rounded-full bg-gold shadow-[0_0_18px_#e7b65c]" />
      <span className="absolute bottom-[18%] right-[22%] size-1.5 rounded-full bg-violet shadow-[0_0_18px_#7c3aed]" />
    </div>
  );
}
