import Link from "next/link";
import { FolderTab } from "@/components/dossier/FolderTab";
import { TornCard } from "@/components/dossier/TornCard";
import { SectionNav } from "@/components/dossier/SectionNav";

const PUBLISHED_IN = [
  "Be Limitless — World Book Fair 2025, New Delhi",
  "Chromatic Currents V3",
  "Golden Realms V4",
  "WhyNot Australia (international)",
  "Bits & Bytes Magazine, BIT Noida (college)",
  "Pratigyan Magazine (India)",
];

const LITERARY_SERVICE = [
  {
    role: "Coordinator, Literature Society, BIT Mesra",
    detail:
      "Led writing, editing, and publication drives; mentored junior writers and curated institutional literary content.",
  },
  {
    role: "Member, News & Publication Society, BIT Mesra",
    detail: "Authored and edited campus newsletters and institutional publications.",
  },
];

export default function LiteraryFile() {
  return (
    <main className="paper-grain min-h-screen bg-paper px-6 py-24 text-paper-ink sm:px-12 sm:py-32">
      <div className="relative z-10 mx-auto w-full max-w-5xl">
        <Link
          href="/"
          className="font-mono text-[11px] uppercase tracking-widest text-paper-accent"
        >
          ← Return to Terminal
        </Link>

        <div className="mt-10">
          <FolderTab
            exhibit="Exhibit B — The Literary File"
            title="The Literary File"
          />
        </div>

        <p className="mt-10 max-w-3xl font-serif text-2xl italic leading-relaxed text-paper-ink/90 sm:text-3xl sm:leading-relaxed">
          Poems and articles published across six venues, from a college
          magazine to an international outlet and the World Book Fair. The
          writing itself hasn&rsquo;t been transcribed into this file yet, so
          this exhibit holds the publication record rather than invented
          text standing in for it.
        </p>

        <div className="mt-20">
          <TornCard
            title="Published In"
            items={PUBLISHED_IN}
            marginNote="also coordinated the Literature Society — edited & mentored junior writers"
          />
        </div>

        <div className="mt-24 max-w-3xl border-t border-paper-line pt-10">
          <h2 className="font-mono text-[11px] uppercase tracking-widest text-paper-accent">
            On the Record
          </h2>
          <p className="mt-4 font-serif text-xl italic leading-relaxed text-paper-ink/80 sm:text-2xl">
            The involvement runs past the byline and into the institution
            itself.
          </p>
          <dl className="mt-8 space-y-6">
            {LITERARY_SERVICE.map((entry) => (
              <div key={entry.role}>
                <dt className="text-base font-semibold text-paper-ink sm:text-lg">
                  {entry.role}
                </dt>
                <dd className="mt-1 text-sm leading-relaxed text-paper-muted sm:text-base">
                  {entry.detail}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <SectionNav />
      </div>
    </main>
  );
}
