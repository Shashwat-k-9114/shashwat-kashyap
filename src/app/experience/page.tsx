import { PaperShell } from "@/components/dossier/PaperShell";

const AA2IT_ROLES = [
  {
    title: "Consultant (Part-Time)",
    dates: "Aug 2026 – Present",
    detail:
      "Oversees a two-person team and provides planning, strategy, and delivery assistance across ongoing Salesforce engagements, following the transition from the full-time role.",
  },
  {
    title: "Salesforce Developer (Full-Time, PPO Conversion)",
    dates: "Jun – Jul 2026",
    detail:
      "Converted to full-time via Pre-Placement Offer (PPO) following the internship. Owned the Maxio integration workstream on Oversight Revenue Cloud, a Salesforce Revenue Cloud Advanced (RCA) implementation for Oversight Systems (Atlanta) — see Projects for the full case study.",
  },
  {
    title: "Salesforce Developer Intern",
    dates: "Dec 2025 – May 2026",
    detail:
      "Designed and delivered a full FMCG Distribution Management System (DMS) and Sales Force Automation (SFA) platform on Salesforce with 20+ custom objects, Flow automation, role-based Lightning Apps, dashboards, and reports, modelled after enterprise deployments at HUL, ITC, and Nestlé. Built a complete inventory lifecycle engine (Available/Reserved/Allocated/Damaged states) with a full audit trail, and an SFA layer (Attendance, Journey Plan, Visit Task auto-generation). Configured role-based security across five roles and three permission sets.",
  },
];

const TIMELINE = [
  {
    company: "MinQro Tech Pvt. Ltd. (PE Front Office)",
    location: "Gurgaon",
    title: "Frappe Developer & AI Consultant",
    dates: "Aug 2026 – Present",
    bullets: [
      "Engaged to build enterprise ERP solutions on the Frappe Framework for private-equity deal and portfolio workflows.",
      "Secured the engagement by independently designing and building CapitalFlow, an enterprise PE Deal & Portfolio Management platform, as a technical audition project — see Projects for the full case study.",
    ],
  },
  {
    company: "Pinaqtech",
    location: "Remote",
    title: "Full-Stack Developer Intern",
    dates: "May – Aug 2025",
    bullets: [
      "Architected and deployed the company's official website end-to-end using the MERN stack. Live: pinaqtech.vercel.app",
    ],
  },
  {
    company: "Oohr Innovations",
    location: "Remote",
    title: "Software Engineering Intern",
    dates: "May – Jul 2025",
    bullets: [
      "Built a full ERP system for educational institutions automating scheduling, attendance, and reporting workflows.",
      "Led the QA cycle, identifying and resolving over 20 critical bugs before launch and delivering measurably improved system stability across all modules.",
    ],
  },
  {
    company: "Furnish Me Architects",
    location: "Remote",
    title: "MIS Intern",
    dates: "May – Jul 2025",
    bullets: [
      "Built and deployed a secure centralised intranet for internal reporting and business analytics, improving data retrieval speed through query optimisation and role-based access controls.",
    ],
  },
  {
    company: "DST Menstrual Hygiene App, BIT Mesra",
    location: "Mesra",
    title: "Senior Developer Intern — Government Project",
    dates: "Jul 2023 – Apr 2024",
    bullets: [
      "Delivered and scaled core features for a Department of Science and Technology-funded public health application, translating clinical requirements into production-ready modules in direct collaboration with healthcare professionals.",
    ],
  },
  {
    company: "CodSoft",
    location: "Remote",
    title: "Python Developer Intern",
    dates: "Sep – Oct 2023",
    bullets: [
      "Produced five Python automation tools covering sentiment analysis, structured data pipelines, and intelligent process scheduling within a two-month engagement.",
    ],
  },
  {
    company: "BIT Mesra (BIT Noida Campus)",
    location: "Noida",
    title: "Senior Intern — BIT Noida Admission Drive",
    dates: "May – Jul 2024",
    bullets: [
      "Led a data-driven digital marketing strategy for the annual admission drive, increasing enquiries over the prior year.",
    ],
  },
  {
    company: "BIT Mesra (BIT Noida Campus)",
    location: "Noida",
    title: "Marketing Intern — BIT Admission Campaign",
    dates: "May – Jul 2023",
    bullets: [
      "Designed and A/B tested digital marketing creatives, achieving improvement in applicant conversion rates across campaigns.",
    ],
  },
  {
    company: "BIT Mesra (BIT Noida Campus)",
    location: "Noida",
    title: "Operations Intern — ICIEM Conference",
    dates: "May – Jun 2023",
    bullets: [
      "Managed end-to-end logistics for 100+ international delegates and reduced document turnaround time through process automation and workflow redesign.",
    ],
  },
];

export default function Experience() {
  return (
    <PaperShell
      exhibit="Exhibit C — Experience"
      title="Service Record"
      intro="Employment history, most recent first. Company, title, dates, and responsibilities — the official record, not the project write-ups (those are filed separately under Projects)."
    >
      <div className="border-l-2 border-paper-line pl-6 sm:pl-8">
        <div className="relative pb-12">
          <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-paper-accent bg-paper sm:-left-[39px]" />
          <span className="font-mono text-[11px] uppercase tracking-widest text-paper-accent">
            AA2IT India Pvt. Ltd., New Delhi — Dec 2025 – Present
          </span>
          <div className="mt-4 space-y-6">
            {AA2IT_ROLES.map((role) => (
              <div key={role.title}>
                <h3 className="text-lg font-semibold text-paper-ink">
                  {role.title}
                </h3>
                <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wide text-paper-muted">
                  {role.dates}
                </p>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-paper-ink/80">
                  {role.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {TIMELINE.map((entry) => (
          <div key={`${entry.company}-${entry.title}`} className="relative pb-12 last:pb-0">
            <span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full border-2 border-paper-accent bg-paper sm:-left-[39px]" />
            <h3 className="text-lg font-semibold text-paper-ink">
              {entry.title}
            </h3>
            <p className="mt-0.5 font-mono text-[11px] uppercase tracking-wide text-paper-muted">
              {entry.company} — {entry.location} — {entry.dates}
            </p>
            <ul className="mt-2 max-w-2xl space-y-1.5 text-sm leading-relaxed text-paper-ink/80">
              {entry.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </PaperShell>
  );
}
