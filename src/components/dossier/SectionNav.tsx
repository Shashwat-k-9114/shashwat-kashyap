"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SECTIONS } from "@/lib/sections";

export function SectionNav() {
  const pathname = usePathname();
  const others = SECTIONS.filter((s) => s.href !== pathname);

  return (
    <nav
      aria-label="Other exhibits"
      className="mt-24 max-w-3xl border-t border-paper-line pt-8"
    >
      <span className="font-mono text-[11px] uppercase tracking-widest text-paper-muted">
        Other Exhibits
      </span>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
        {others.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="font-mono text-[11px] uppercase tracking-widest text-paper-accent underline-offset-2 hover:underline"
          >
            {s.label} ›
          </Link>
        ))}
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-widest text-paper-muted underline-offset-2 hover:underline"
        >
          ← Terminal
        </Link>
      </div>
    </nav>
  );
}
