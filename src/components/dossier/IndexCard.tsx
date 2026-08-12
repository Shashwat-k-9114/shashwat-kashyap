"use client";

import { useState } from "react";

function Paperclip({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 40"
      className={className}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
    >
      <path d="M6 8 C6 4 10 2 13 2 C17 2 20 5 20 9 L20 28 C20 32 17 35 13 35 C9 35 6 32 6 28 L6 12 C6 10 8 9 9 9 C11 9 12 10 12 12 L12 26" />
    </svg>
  );
}

export function IndexCard({
  title,
  meta,
  summary,
  detail,
  stamp,
  rotate = 0,
}: {
  title: string;
  meta: string;
  summary: string;
  detail: string;
  stamp: string;
  rotate?: number;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        style={{ transform: rotate ? `rotate(${rotate}deg)` : undefined }}
        className="relative block w-full rounded-sm border border-paper-line bg-paper p-5 text-left shadow-md transition-shadow duration-300 ease-out hover:shadow-lg"
      >
        <Paperclip className="absolute -top-3 left-4 h-9 w-6 -rotate-12 text-paper-muted" />
        <h3 className="text-lg font-semibold text-paper-ink">{title}</h3>
        <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-paper-muted">
          {meta}
        </p>
        <p className="mt-3 text-sm leading-relaxed text-paper-ink/80">
          {summary}
        </p>
        <span className="mt-4 block font-mono text-[11px] uppercase tracking-widest text-paper-accent">
          {open ? "‹ Close citation" : "Tap to view citation ›"}
        </span>
      </button>

      <div
        className="grid transition-[grid-template-rows] duration-300 ease-out"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <div className="mt-3 rotate-1 rounded-sm border border-paper-line bg-paper-raised p-5 shadow-sm">
            <span className="inline-block -rotate-[8deg] rounded-sm border-2 border-paper-accent px-2 py-0.5 font-mono text-[11px] uppercase tracking-widest text-paper-accent">
              {stamp}
            </span>
            <p className="mt-3 text-sm leading-relaxed text-paper-ink/90">
              {detail}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
