import { PaperShell } from "@/components/dossier/PaperShell";
import { RolodexCard } from "@/components/dossier/RolodexCard";

const CLIENTS = [
  {
    name: "ICIEM 2026 Conference Portal",
    description:
      "As Head of Web Development for ICIEM 2025 & 2026 — paper submission, peer review, delegate coordination (100+ participants) across two consecutive editions.",
    link: "iciem.vercel.app",
  },
  {
    name: "TEDx BIT Mesra",
    description:
      "As Organiser — led end-to-end execution of the institute's inaugural TEDx event, covering logistics, sponsorship, and this site: automated registration, payment validation, Google Sheets integration.",
    link: "ted-x-bitnoida.vercel.app",
  },
  {
    name: "Radiant Education",
    description: "Institute website with full admin CMS and content management.",
    link: "radianteducation.org",
  },
  {
    name: "EasyMyVacations Global (Retainer)",
    description:
      "Travel agency: quote generator, itinerary builder, package management.",
    link: "easemyvacationsglobal.com",
  },
  {
    name: "EaseMyVacations CRM (Retainer)",
    description:
      "Internal CRM for travel agency operations and lead/booking management.",
  },
  {
    name: "TravNexa (Retainer)",
    description: "B2B travel portal.",
  },
  {
    name: "Palmist Bajrang",
    description:
      "Nine-page Vedic astrologer site: custom design system, GSAP animations, full SEO.",
    link: "palmistbajrang.com",
  },
  {
    name: "Expert Driving School",
    description: "Performance-optimised Three.js site, IntersectionObserver animation.",
    link: "expert-driving-school.vercel.app",
  },
  {
    name: "Burgeon Engineering",
    description: "Full company website, delivered in a single revision cycle.",
    link: "burgeon-new.vercel.app",
  },
  {
    name: "Project Sathi (NGO)",
    description:
      "Mobile-first NGO site for Sai Helping Hands Foundation (Harvard HPAIR 2025).",
    link: "project-sathi.vercel.app",
  },
  {
    name: "Ctrl+Alt+Elite",
    description: "Animated tech community event website.",
    link: "ctrl-alt-elite-blond.vercel.app",
  },
  {
    name: "MCA Placement Portal, BIT Mesra",
    description:
      "Centralised placement tracking and analytics portal for MCA students.",
    link: "bit-mca-placement.vercel.app",
  },
  {
    name: "Dr. Naman (Retainer)",
    description: "Medical professional portfolio.",
    link: "dr-naman.pages.dev",
  },
  {
    name: "Ankit Raj Ojha",
    description: "Personal portfolio website.",
    link: "ankitrajojha.com",
  },
  {
    name: "Bharat Consultancy",
    description: "Consultancy website.",
    link: "bharat-consultancy-six.vercel.app",
  },
  {
    name: "Kashti Adventures",
    description: "Adventure/travel booking site.",
    link: "kashti.pages.dev",
  },
  {
    name: "CampusGarh",
    description:
      "College discovery platform: smart listings, advanced filters, head-to-head comparisons, placement analytics, verified reviews, exam hub.",
    link: "campusgarh.com",
  },
  {
    name: "Varsha Mangal Mahotsav",
    description:
      "Registration landing page for a 45-lakh-tree planting campaign (Ankitgram Sewadham Ashram): Three.js/GSAP animation, Google Sheets/Apps Script backend.",
  },
  {
    name: "Bespoke Portfolios (5 clients)",
    description:
      "Custom portfolios for a Head of Alliances, Research Analyst, ServiceNow Developer, Professor, and Illustrator.",
  },
];

export default function Freelance() {
  return (
    <PaperShell
      exhibit="Exhibit E — Freelance / Business"
      title="Client Rolodex"
      intro="20+ production deployments · 8+ industries served · 100% on-time delivery. Tap a card to bring it to the front."
    >
      <div className="grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {CLIENTS.map((client, i) => (
          <RolodexCard key={client.name} index={i} {...client} />
        ))}
      </div>
    </PaperShell>
  );
}
