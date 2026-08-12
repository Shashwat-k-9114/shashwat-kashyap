"use client";

import { useState } from "react";

const RESTING_ROTATIONS = [-2, 1.5, -1, 2, -1.5, 1];

export function RolodexCard({
  name,
  description,
  link,
  index,
}: {
  name: string;
  description: string;
  link?: string;
  index: number;
}) {
  const [front, setFront] = useState(false);
  const restRotate = RESTING_ROTATIONS[index % RESTING_ROTATIONS.length];

  const toggleFront = () => setFront((f) => !f);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={toggleFront}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleFront();
        }
      }}
      aria-expanded={front}
      style={{ transform: front ? "none" : `rotate(${restRotate}deg)` }}
      className={`relative w-full cursor-pointer rounded-sm border border-paper-line bg-paper-raised p-5 text-left transition-all duration-200 ease-out ${
        front ? "z-20 -translate-y-1 scale-[1.03] shadow-xl" : "shadow-sm"
      }`}
    >
      <h3 className="text-base font-semibold text-paper-ink">{name}</h3>
      <p className="mt-2 text-sm leading-relaxed text-paper-muted">
        {description}
      </p>
      {link && (
        <a
          href={`https://${link}`}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          className={`relative z-10 mt-3 inline-block font-mono text-[11px] uppercase tracking-widest underline-offset-2 transition-colors hover:underline ${
            front ? "text-paper-accent" : "text-paper-muted"
          }`}
        >
          Visit {link} ↗
        </a>
      )}
    </div>
  );
}
