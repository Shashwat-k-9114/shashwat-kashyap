import Link from "next/link";
import { PaperShell } from "@/components/dossier/PaperShell";
import { IndexCard } from "@/components/dossier/IndexCard";

const CITATIONS = [
  {
    title: "Best Paper Prize",
    meta: "ICIEM 2026",
    summary: "₹5,000 cash — 4th International Conference on Innovation in Engineering & Management.",
    detail:
      "Awarded for \"A Hybrid Policy-Calibrated Framework for Adaptive Carbon Estimation and ESG Benchmarking\" — see the Carbon.ESG case study under Projects for full detail.",
    stamp: "Awarded",
    rotate: -1.5,
  },
  {
    title: "Best Student Volunteer Award",
    meta: "ICIEM 2026",
    summary: "Recognised for conference operations and delegate coordination.",
    detail:
      "Awarded alongside the Best Paper Prize and Paper Presentation Award at ICIEM 2026.",
    stamp: "Confirmed",
    rotate: 1,
  },
  {
    title: "Paper Presentation Award",
    meta: "ICIEM 2026",
    summary: "For the presentation of the hybrid carbon estimation research.",
    detail:
      "One of three honours received at ICIEM 2026 alongside the Best Paper Prize and Best Student Volunteer Award.",
    stamp: "Verified",
    rotate: -1,
  },
  {
    title: "GP Birla Foundation Scholarship",
    meta: "BIT Mesra",
    summary: "Awarded for academic excellence.",
    detail: "Institutional scholarship awarded on the basis of academic excellence at BIT Mesra.",
    stamp: "Confirmed",
    rotate: 1.5,
  },
  {
    title: "Dr. Usha Aggarwal Trust Scholarship",
    meta: "BIT Mesra",
    summary: "Awarded for academic performance and institutional contribution.",
    detail:
      "Recognises both academic performance and contribution to institutional life at BIT Mesra.",
    stamp: "Confirmed",
    rotate: -2,
  },
  {
    title: "HBMK Foundation Scholarship",
    meta: "BIT Mesra",
    summary: "Competitive award for outstanding academic achievement.",
    detail: "A competitively awarded scholarship for outstanding academic achievement at BIT Mesra.",
    stamp: "Awarded",
    rotate: 2,
  },
  {
    title: "Merit Scholarship",
    meta: "BIT Mesra",
    summary: "Three-time recipient, across consecutive academic years.",
    detail:
      "Awarded in three consecutive academic years at BIT Mesra on the basis of academic merit.",
    stamp: "×3 Confirmed",
    rotate: -1,
  },
];

const CREDENTIALS = [
  {
    title: "Salesforce Certified Agentforce Specialist",
    detail: "Active — issued December 2025 — Credential ID 7203889",
  },
  {
    title: "Trailhead",
    detail:
      "Expeditioner Rank · 81 Badges · 40,725 Points · 13 Trails · 3 Superbadges · Agentblazer Innovator 2025",
  },
  {
    title: "Master of Computer Applications (MCA)",
    detail:
      "Birla Institute of Technology, Mesra · 2024–2026 · CGPA 8.13 (Last Semester SGPA 9.0)",
  },
  {
    title: "Bachelor of Computer Applications (BCA)",
    detail: "Birla Institute of Technology, Mesra · 2021–2024 · CGPA 7.76",
  },
];

export default function Education() {
  return (
    <PaperShell
      exhibit="Exhibit A — Education & Honours"
      title="Citations Record"
      intro="The official commendation log — awards, scholarships, and academic credentials. Each entry is clipped to the page; tap a card to view its stamped citation."
    >
      <div className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2">
        {CITATIONS.map((citation) => (
          <IndexCard key={citation.title} {...citation} />
        ))}
      </div>

      <p className="mt-12 max-w-xl text-sm text-paper-muted">
        Full research detail for the Best Paper Prize lives with the
        Carbon.ESG case study —{" "}
        <Link href="/projects" className="text-paper-accent underline">
          see Projects
        </Link>
        .
      </p>

      <div className="mt-16 border-t border-paper-line pt-8">
        <h2 className="font-mono text-[11px] uppercase tracking-widest text-paper-accent">
          Credentials
        </h2>
        <dl className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {CREDENTIALS.map((item) => (
            <div key={item.title}>
              <dt className="text-sm font-semibold text-paper-ink">
                {item.title}
              </dt>
              <dd className="mt-1 text-sm text-paper-muted">{item.detail}</dd>
            </div>
          ))}
        </dl>
      </div>
    </PaperShell>
  );
}
