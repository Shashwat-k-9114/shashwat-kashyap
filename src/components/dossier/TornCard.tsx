"use client";

import { useState } from "react";

const TORN_EDGE =
  "polygon(0% 6%, 4% 0%, 9% 5%, 14% 1%, 19% 6%, 24% 2%, 29% 7%, 34% 1%, 39% 5%, 44% 0%, 49% 6%, 54% 2%, 59% 7%, 64% 1%, 69% 5%, 74% 0%, 79% 6%, 84% 2%, 89% 7%, 94% 1%, 100% 5%, 100% 100%, 0% 100%)";

export function TornCard({
  title,
  items,
  marginNote,
}: {
  title: string;
  items: string[];
  marginNote: string;
}) {
  const [peeled, setPeeled] = useState(false);

  return (
    <div className="relative">
      <div className="absolute right-2 top-6 z-0 w-40 -rotate-3 rounded-sm bg-[#fff3a3] px-4 py-4 font-hand text-lg leading-snug text-paper-ink shadow-md sm:-right-12 sm:top-10 sm:w-56 sm:text-xl">
        {marginNote}
      </div>

      <button
        type="button"
        onClick={() => setPeeled((p) => !p)}
        aria-expanded={peeled}
        className="relative z-10 block w-full max-w-2xl rounded-sm bg-paper-raised p-8 pt-10 text-left shadow-lg transition-transform duration-300 ease-out sm:p-10 sm:pt-12"
        style={{
          clipPath: TORN_EDGE,
          transform: peeled
            ? "translate(-22%, -14%) rotate(-3deg)"
            : undefined,
        }}
      >
        <h3 className="font-mono text-[11px] uppercase tracking-widest text-paper-accent">
          {title}
        </h3>
        <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-3 text-base leading-relaxed text-paper-ink/90 sm:grid-cols-2 sm:text-lg">
          {items.map((item) => (
            <li key={item} className="font-serif italic">
              {item}
            </li>
          ))}
        </ul>
        <span className="mt-6 block font-mono text-[11px] uppercase tracking-widest text-paper-muted">
          {peeled ? "‹ Tap to settle" : "Tap to peel ›"}
        </span>
      </button>
    </div>
  );
}
