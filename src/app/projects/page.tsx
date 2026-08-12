import { PaperShell } from "@/components/dossier/PaperShell";
import { ManilaFolder } from "@/components/dossier/ManilaFolder";

const FLAGSHIPS = [
  {
    name: "CapitalFlow",
    stack: "Frappe Framework · Python · MariaDB",
    date: "2026",
    problem:
      "Private equity firms run deal and portfolio workflows — company tracking, deal pipeline, investments, due diligence — on generic tools not built for institutional PE processes. Built independently as a technical audition project to secure the MinQro Tech engagement.",
    architecture:
      "Normalised data model spanning Companies, Deals, Investments, Due Diligence, and Portfolio Management modules on the Frappe Framework.",
    built:
      "Role-based workspaces, workflow automation, and enterprise document lifecycle management, modelled on institutional PE workflows.",
    outcome:
      "Secured the Frappe Developer & AI Consultant engagement at MinQro Tech (PE Front Office) — the project itself was the audition. Demonstrates ERP architecture, business process modelling, and scalable enterprise application design.",
    note: "built solo as an audition project — it worked",
  },
  {
    name: "Oversight Revenue Cloud — Maxio Integration",
    stack: "Salesforce RCA · Maxio · Oversight Systems (Atlanta)",
    date: "Jun – Jul 2026",
    problem:
      "Oversight Systems needed contract, subscription, usage, and renewal/pricing data kept in sync between a new Salesforce Revenue Cloud Advanced (RCA) implementation and Maxio's billing platforms (Advanced Billing/Chargify and Maxio Platform/SaaSOptics) — two systems with structurally different data models.",
    architecture:
      "Mapped RCA's contract/asset data model against Maxio's billing structures ahead of SIT and UAT; authored the integration approach, effort, and dependency documentation.",
    built:
      "Led requirements gathering for syncing contract details, subscription tiers, usage metrics, and renewal/price deltas between the two systems. Owned the Maxio integration workstream while a separate team member led the core RCA workstream.",
    outcome:
      "Integration approach and dependency mapping completed ahead of SIT/UAT. Role continued into a part-time Consultant position overseeing a two-person team on the same account.",
    note: "owned this workstream solo",
  },
  {
    name: "Carbon.ESG",
    stack: "Python · Gradient Boosting · Flask · GHG Protocol",
    date: "2025 · ICIEM 2026",
    problem:
      "ESG carbon estimation tools are typically either purely rule-based (rigid, policy-blind) or purely ML-driven (accurate but opaque and hard to benchmark against regulation). Neither adapts well to shifting policy regimes or sparse-data sectors.",
    architecture:
      "Hybrid model fusing a Gradient Boosting Regressor with GHG Protocol deterministic computation, plus a dynamic alpha-blending mechanism that weights model contributions in real time based on data density, sector context, and active policy regime.",
    built:
      "An enterprise ESG sector classifier spanning eight industry categories, and Carbon.ESG — a Flask web platform providing interactive ESG dashboards, regulatory compliance tools, and automated PDF sustainability certificate generation.",
    outcome:
      "R² = 0.9757, MAPE = 5.51%, outperforming both standalone ML and rule-based baselines. ESG sector classifier reached 90.25% accuracy. Won the Best Paper Prize (₹5,000) at ICIEM 2026, alongside the Best Student Volunteer Award and Paper Presentation Award. Live at carbon-esg-e9lg.onrender.com.",
    note: "R² 0.9757 — Best Paper Prize, ICIEM 2026",
  },
  {
    name: "File Vault",
    stack: "Python · FastAPI · PostgreSQL · MinIO",
    date: "2026",
    problem:
      "Teams need a multi-tenant file storage and search platform that handles any file type — documents, media, spreadsheets, PDFs — with verified isolation between tenants, not a generic single-tenant upload tool.",
    architecture:
      "Control-plane registry that provisions a dedicated database and MinIO bucket per organisation, with per-request tenant routing. PostgreSQL holds metadata; MinIO holds the objects.",
    built:
      "Upload, download, metadata search, stats, and soft-delete workflows, backed by an orphan-file sweeper for cleanup.",
    outcome:
      "Verified data isolation across tenants. Open source at github.com/Shashwat-k-9114/file-vault.",
    note: "verified isolation across every tenant",
  },
];

const SELECTED_PROJECTS = [
  {
    name: "AI Interviewer",
    stack: "Next.js · FastAPI · MongoDB · Llama 3 · WebSocket",
    date: "2026",
    line: "Autonomous AI-avatar interview platform with real-time WebSocket sessions, Llama-3-generated questions, and an evaluation engine producing composite scoring, behavioural fingerprinting, skill radar charts, AI-likelihood detection, and timing anomaly scoring.",
  },
  {
    name: "MedAI",
    stack: "Python · Flask · scikit-learn",
    date: "2026",
    line: "Clinical screening platform for Diabetes, Parkinson's Disease, and Heart Disease using independently trained models, returning probability-scored risk assessments with risk factor breakdowns.",
  },
  {
    name: "GradLink",
    stack: "MERN Stack · Render",
    date: "2023",
    line: "Alumni networking portal for BIT alumni and students — real-time chat, batch/department search, connection workflows. Live in production.",
  },
  {
    name: "SkyVault",
    stack: "React · Node.js · MongoDB",
    date: "2024",
    line: "End-to-end encrypted file-sharing platform with role-based permissions, analytics dashboards, and audit logs.",
  },
  {
    name: "F1 Oracle",
    stack: "Python · Streamlit · Random Forest",
    date: "2025",
    line: "Predictive engine trained on historical F1 race data, forecasting qualifying/race outcomes with interactive visualisation and real-time simulation.",
  },
  {
    name: "EV Digital Twin",
    stack: "Python · Streamlit · ML",
    date: "2025",
    line: "Real-time anomaly detection for EV battery health — voltage/temperature deviation visualisation with predictive dashboards.",
  },
  {
    name: "Alfred",
    stack: "Python · NLP · Voice Recognition",
    date: "2023",
    line: "Voice-controlled desktop automation assistant, 90% command recognition accuracy.",
  },
];

const ADDITIONAL_PROJECTS = [
  "AI-Enabled CRM Platform (OpenAI API)",
  "PlantGuard AI (Computer Vision)",
  "ClarifAI Prompt Engine",
  "CineMatch AI (TMDB API)",
  "Fake News Detector (NLP)",
  "ICU Mortality Predictor",
  "LifeCompass ML",
  "Stock Price Prediction",
  "Car Price Predictor",
  "Weather Forecasting App",
  "Timetable Generator for BIT Noida (production)",
];

export default function Projects() {
  return (
    <PaperShell
      exhibit="Exhibit D — Projects"
      title="Case Files"
      intro="Four flagship builds, filed in full. Tap a folder to open it."
    >
      <div className="space-y-10">
        {FLAGSHIPS.map((project) => (
          <ManilaFolder key={project.name} {...project} />
        ))}
      </div>

      <div className="mt-20 border-t border-paper-line pt-10">
        <h2 className="font-mono text-[11px] uppercase tracking-widest text-paper-accent">
          Additional Work
        </h2>
        <p className="mt-2 max-w-xl text-sm text-paper-muted">
          Further selected projects, filed without the full case-study
          treatment.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {SELECTED_PROJECTS.map((project) => (
            <div
              key={project.name}
              className="rounded-sm border border-paper-line bg-paper-raised p-4"
            >
              <div className="flex items-baseline justify-between gap-2">
                <h3 className="text-sm font-semibold text-paper-ink">
                  {project.name}
                </h3>
                <span className="shrink-0 font-mono text-[10px] uppercase tracking-wide text-paper-muted">
                  {project.date}
                </span>
              </div>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-wide text-paper-muted">
                {project.stack}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-paper-ink/80">
                {project.line}
              </p>
            </div>
          ))}
        </div>

        <p className="mt-8 text-sm leading-relaxed text-paper-muted">
          <span className="font-semibold text-paper-ink">
            Additional projects:
          </span>{" "}
          {ADDITIONAL_PROJECTS.join(" · ")}
        </p>
      </div>
    </PaperShell>
  );
}
