import Link from "next/link";
import type { ReactNode } from "react";
import { SectionNav } from "./SectionNav";

export function PaperShell({
  exhibit,
  title,
  intro,
  children,
}: {
  exhibit: string;
  title: string;
  intro?: string;
  children: ReactNode;
}) {
  return (
    <main className="paper-grain min-h-screen bg-paper px-6 py-16 text-paper-ink sm:px-12">
      <div className="relative z-10 mx-auto w-full max-w-4xl">
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-widest text-paper-accent"
        >
          ← Return to Terminal
        </Link>

        <span className="mt-8 block font-mono text-[11px] uppercase tracking-widest text-paper-accent">
          {exhibit}
        </span>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-paper-ink sm:text-5xl">
          {title}
        </h1>
        {intro && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-paper-muted">
            {intro}
          </p>
        )}

        <div className="mt-12">{children}</div>

        <SectionNav />
      </div>
    </main>
  );
}
