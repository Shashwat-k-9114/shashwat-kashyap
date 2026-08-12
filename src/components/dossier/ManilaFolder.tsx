"use client";

import { useState } from "react";
import { StickyNote } from "./StickyNote";

export function ManilaFolder({
  name,
  stack,
  date,
  problem,
  architecture,
  built,
  outcome,
  note,
}: {
  name: string;
  stack: string;
  date: string;
  problem: string;
  architecture: string;
  built: string;
  outcome: string;
  note: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="relative pt-6">
      <StickyNote
        rotate={-6}
        className="absolute -right-2 -top-1 z-10 sm:right-4"
      >
        {note}
      </StickyNote>

      <div className="rounded-sm border border-paper-line bg-[#d9c9a3] shadow-md">
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="flex w-full items-start justify-between gap-4 px-6 py-5 text-left"
        >
          <div>
            <span className="font-mono text-[11px] uppercase tracking-widest text-paper-accent">
              {date}
            </span>
            <h3 className="mt-1 text-xl font-semibold text-paper-ink">
              {name}
            </h3>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-wide text-paper-muted">
              {stack}
            </p>
          </div>
          <span className="shrink-0 font-mono text-[11px] uppercase tracking-widest text-paper-accent">
            {open ? "‹ Close folder" : "Open folder ›"}
          </span>
        </button>

        <div
          className="grid transition-[grid-template-rows] duration-300 ease-out"
          style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
        >
          <div className="overflow-hidden">
            <div className="space-y-4 border-t border-paper-line/60 bg-paper px-6 py-6 text-sm leading-relaxed text-paper-ink/90">
              <p>
                <span className="font-semibold text-paper-ink">
                  Problem —{" "}
                </span>
                {problem}
              </p>
              <p>
                <span className="font-semibold text-paper-ink">
                  Architecture —{" "}
                </span>
                {architecture}
              </p>
              <p>
                <span className="font-semibold text-paper-ink">
                  What was built —{" "}
                </span>
                {built}
              </p>
              <p>
                <span className="font-semibold text-paper-ink">
                  Outcome —{" "}
                </span>
                {outcome}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
