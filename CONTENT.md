# CONTENT.md

Source of truth for all copy on the site. Sourced from
`ShashwatKashyap_Resume_Aug_2026-4.docx`. Point later build sessions at this
file instead of re-deriving content from the resume each time.

Do not invent metrics, dates, or client names beyond what's here. If a
section needs more detail than the resume gives, ask rather than fabricate.

---

## Identity (Cover / Home)

- **Name:** Shashwat Kashyap
- **Positioning line (resume header):** Enterprise Software Engineer |
  Frappe & ERPNext | AI Systems | Salesforce Certified Agentforce Specialist
- **One-line summary:** Enterprise software engineer and Salesforce-certified
  Agentforce Specialist building production systems across Salesforce
  RCA/Maxio integrations, Frappe/ERPNext platforms, and full-stack AI
  applications. Delivered 20+ freelance production deployments across 8+
  industries alongside enterprise engagements at AA2IT and PE Front Office
  (MinQro Tech).
- **Location:** Delhi NCR, India
- **Contact:** kashyapshashwat77@gmail.com · shashwatkashyap.com
- **Headline stats for the cover stat block:**
  - 20+ production deployments
  - 8+ industries served
  - 100% on-time delivery
  - Best Paper Prize, ICIEM 2026

---

## Case Studies (flagship, full dossier treatment)

### CapitalFlow
**Stack:** Frappe Framework · Python · MariaDB
**Date:** 2026
**Problem:** Private equity firms run deal and portfolio workflows —
company tracking, deal pipeline, investments, due diligence — on generic
tools not built for institutional PE processes. Built independently as a
technical audition project to secure the MinQro Tech engagement.
**Architecture:** Normalised data model spanning Companies, Deals,
Investments, Due Diligence, and Portfolio Management modules on the Frappe
Framework.
**What was built:** Role-based workspaces, workflow automation, and
enterprise document lifecycle management, modelled on institutional PE
workflows.
**Outcome:** Secured the Frappe Developer & AI Consultant engagement at
MinQro Tech (PE Front Office) — the project itself was the audition.
Demonstrates ERP architecture, business process modelling, and scalable
enterprise application design.

---

### Oversight Revenue Cloud — Maxio Integration
**Client:** Oversight Systems (Atlanta) — via AA2IT
**Date:** Jun – Jul 2026 (as Salesforce Developer, full-time PPO)
**Problem:** Oversight Systems needed contract, subscription, usage, and
renewal/pricing data kept in sync between a new Salesforce Revenue Cloud
Advanced (RCA) implementation and Maxio's billing platforms (Advanced
Billing/Chargify and Maxio Platform/SaaSOptics) — two systems with
structurally different data models.
**Architecture:** Mapped RCA's contract/asset data model against Maxio's
billing structures ahead of SIT and UAT; authored the integration approach,
effort, and dependency documentation.
**What was built:** Led requirements gathering for syncing contract
details, subscription tiers, usage metrics, and renewal/price deltas
between the two systems. Owned the Maxio integration workstream while a
separate team member led the core RCA workstream.
**Outcome:** Integration approach and dependency mapping completed ahead of
SIT/UAT. Role continued into a part-time Consultant position overseeing a
two-person team on the same account.

---

### Carbon.ESG
**Stack:** Python · Gradient Boosting · Flask · GHG Protocol
**Date:** 2025 · Research published at ICIEM 2026
**Problem:** ESG carbon estimation tools are typically either purely
rule-based (rigid, policy-blind) or purely ML-driven (accurate but
opaque and hard to benchmark against regulation). Neither adapts well to
shifting policy regimes or sparse-data sectors.
**Architecture:** Hybrid model fusing a Gradient Boosting Regressor with
GHG Protocol deterministic computation, plus a dynamic alpha-blending
mechanism that weights model contributions in real time based on data
density, sector context, and active policy regime.
**What was built:** An enterprise ESG sector classifier spanning eight
industry categories, and Carbon.ESG — a Flask web platform providing
interactive ESG dashboards, regulatory compliance tools, and automated PDF
sustainability certificate generation.
**Outcome:** R² = 0.9757, MAPE = 5.51%, outperforming both standalone ML
and rule-based baselines. ESG sector classifier reached 90.25% accuracy.
Won the **Best Paper Prize** (₹5,000) at ICIEM 2026, alongside the Best
Student Volunteer Award and Paper Presentation Award. Live at
carbon-esg-e9lg.onrender.com.

---

### File Vault
**Stack:** Python · FastAPI · PostgreSQL · MinIO
**Date:** 2026
**Problem:** Teams need a multi-tenant file storage and search platform
that handles any file type — documents, media, spreadsheets, PDFs — with
verified isolation between tenants, not a generic single-tenant upload
tool.
**Architecture:** Control-plane registry that provisions a dedicated
database and MinIO bucket per organisation, with per-request tenant
routing. PostgreSQL holds metadata; MinIO holds the objects.
**What was built:** Upload, download, metadata search, stats, and
soft-delete workflows, backed by an orphan-file sweeper for cleanup.
**Outcome:** Verified data isolation across tenants. Open source at
github.com/Shashwat-k-9114/file-vault.

---

## Additional Work (dense grid, lighter treatment)

### Selected Projects (beyond the four flagships)

| Project | Stack | Date | One-liner |
|---|---|---|---|
| AI Interviewer | Next.js · FastAPI · MongoDB · Llama 3 · WebSocket | 2026 | Autonomous AI-avatar interview platform with real-time WebSocket sessions, Llama-3-generated questions, and an evaluation engine producing composite scoring, behavioural fingerprinting, skill radar charts, AI-likelihood detection, and timing anomaly scoring. |
| MedAI | Python · Flask · scikit-learn | 2026 | Clinical screening platform for Diabetes, Parkinson's Disease, and Heart Disease using independently trained models, returning probability-scored risk assessments with risk factor breakdowns. |
| GradLink | MERN Stack · Render | 2023 | Alumni networking portal for BIT alumni and students — real-time chat, batch/department search, connection workflows. Live in production. |
| SkyVault | React · Node.js · MongoDB | 2024 | End-to-end encrypted file-sharing platform with role-based permissions, analytics dashboards, and audit logs. |
| F1 Oracle | Python · Streamlit · Random Forest | 2025 | Predictive engine trained on historical F1 race data, forecasting qualifying/race outcomes with interactive visualisation and real-time simulation. |
| EV Digital Twin | Python · Streamlit · ML | 2025 | Real-time anomaly detection for EV battery health — voltage/temperature deviation visualisation with predictive dashboards. |
| Alfred | Python · NLP · Voice Recognition | 2023 | Voice-controlled desktop automation assistant, 90% command recognition accuracy. |

**Additional projects (name only, no case-study treatment):** AI-Enabled
CRM Platform (OpenAI API), PlantGuard AI (Computer Vision), ClarifAI Prompt
Engine, CineMatch AI (TMDB API), Fake News Detector (NLP), ICU Mortality
Predictor, LifeCompass ML, Stock Price Prediction, Car Price Predictor,
Weather Forecasting App, Timetable Generator for BIT Noida (production).

### Freelance & Client Delivery

Headline: **20+ production deployments · 8+ industries served · 100%
on-time delivery**

| Client / Project | Description | Link |
|---|---|---|
| ICIEM 2026 Conference Portal | Paper submission, peer review, delegate coordination (100+ participants) | iciem.vercel.app |
| TEDx BIT Mesra | Inaugural TEDx site: automated registration, payment validation, Google Sheets integration | ted-x-bitnoida.vercel.app |
| Radiant Education | Institute website with full admin CMS and content management | radianteducation.org |
| EasyMyVacations Global (Retainer) | Travel agency: quote generator, itinerary builder, package management | easemyvacationsglobal.com |
| EaseMyVacations CRM (Retainer) | Internal CRM for travel agency operations and lead/booking management | — |
| TravNexa (Retainer) | B2B travel portal | — |
| Palmist Bajrang | Nine-page Vedic astrologer site: custom design system, GSAP animations, full SEO | palmistbajrang.com |
| Expert Driving School | Performance-optimised Three.js site, IntersectionObserver animation | expert-driving-school.vercel.app |
| Burgeon Engineering | Full company website, delivered in a single revision cycle | burgeon-new.vercel.app |
| Project Sathi (NGO) | Mobile-first NGO site for Sai Helping Hands Foundation (Harvard HPAIR 2025) | project-sathi.vercel.app |
| Ctrl+Alt+Elite | Animated tech community event website | ctrl-alt-elite-blond.vercel.app |
| MCA Placement Portal, BIT Mesra | Centralised placement tracking and analytics portal for MCA students | bit-mca-placement.vercel.app |
| Dr. Naman (Retainer) | Medical professional portfolio | dr-naman.pages.dev |
| Ankit Raj Ojha | Personal portfolio website | ankitrajojha.com |
| Bharat Consultancy | Consultancy website | bharat-consultancy-six.vercel.app |
| Kashti Adventures | Adventure/travel booking site | kashti.pages.dev |
| CampusGarh | College discovery platform: smart listings, advanced filters, head-to-head comparisons, placement analytics, verified reviews, exam hub | campusgarh.com |
| Varsha Mangal Mahotsav (Ankitgram Sewadham Ashram) | Registration landing page for a 45-lakh-tree planting campaign: Three.js/GSAP animation, Google Sheets/Apps Script backend | — |
| Bespoke Portfolios (5 clients) | Custom portfolios for Head of Alliances, Research Analyst, ServiceNow Developer, Professor, Illustrator | — |

---

## The Literary File

### Published in (back-cover credits page)
- **Be Limitless** — World Book Fair 2025, New Delhi
- **Chromatic Currents V3**
- **Golden Realms V4**
- **WhyNot Australia** (international)
- **Bits & Bytes Magazine**, BIT Noida (college)
- **Pratigyan Magazine** (India)

### Note
Resume records that poems and articles were published in the above venues
but does not include the poem/article text itself. Actual writing samples
for the page-swipe component need to be sourced separately — flag this
rather than inventing text when building the Literary File section.

---

## Citations (Honours, Awards & Scholarships — stamped dossier record)

- **Best Paper Prize** (₹5,000 cash) — ICIEM 2026, 4th International
  Conference on Innovation in Engineering & Management
- **Best Student Volunteer Award** — ICIEM 2026
- **Paper Presentation Award** — ICIEM 2026
- **GP Birla Foundation Scholarship** — awarded for academic excellence,
  BIT Mesra
- **Dr. Usha Aggarwal Trust Scholarship** — awarded for academic
  performance and institutional contribution, BIT Mesra
- **HBMK Foundation Scholarship** — competitive award for outstanding
  academic achievement, BIT Mesra
- **Merit Scholarship** — three-time recipient at BIT Mesra, across
  consecutive academic years

### Research & Publication (also feeds the Research citation)
**A Hybrid Policy-Calibrated Framework for Adaptive Carbon Estimation and
ESG Benchmarking** — ICIEM 2026. Full detail under Carbon.ESG case study
above.

---

## Credentials Strip

- **Salesforce Certified Agentforce Specialist** — Active, issued December
  2025, Credential ID 7203889
- **Trailhead:** Expeditioner Rank · 81 Badges · 40,725 Points · 13 Trails
  · 3 Superbadges · Agentblazer Innovator 2025
- **Master of Computer Applications (MCA)** — Birla Institute of
  Technology, Mesra · 2024–2026 · CGPA 8.13 (Last Semester SGPA 9.0)
- **Bachelor of Computer Applications (BCA)** — Birla Institute of
  Technology, Mesra · 2021–2024 · CGPA 7.76

---

## Professional Experience (reference — for case-study framing, not a
standalone section)

- **Frappe Developer & AI Consultant**, MinQro Tech Pvt. Ltd. (PE Front
  Office), Gurgaon — Aug 2026–Present
- **AA2IT India Pvt. Ltd.**, New Delhi — Dec 2025–Present
  - Consultant (Part-Time) — Aug 2026–Present: oversees a two-person team
    across ongoing Salesforce engagements
  - Salesforce Developer (Full-Time, PPO Conversion) — Jun–Jul 2026: owned
    the Maxio integration workstream on Oversight Revenue Cloud (see case
    study above)
  - Salesforce Developer Intern — Dec 2025–May 2026: delivered a full FMCG
    Distribution Management System (DMS) and Sales Force Automation (SFA)
    platform — 20+ custom objects, Flow automation, role-based Lightning
    Apps, dashboards, reports; full inventory lifecycle engine (Available/
    Reserved/Allocated/Damaged states) with audit trail; SFA layer
    (Attendance, Journey Plan, Visit Task auto-generation); role-based
    security across five roles and three permission sets
- **Full-Stack Developer Intern**, Pinaqtech, Remote — May–Aug 2025:
  architected and deployed the company's official website end-to-end
  (MERN). Live: pinaqtech.vercel.app
- **Software Engineering Intern**, Oohr Innovations, Remote — May–Jul
  2025: built a full ERP system for educational institutions (scheduling,
  attendance, reporting); led QA, resolved 20+ critical bugs pre-launch
- **MIS Intern**, Furnish Me Architects, Remote — May–Jul 2025: secure
  centralised intranet for internal reporting/analytics, query-optimised
- **Senior Developer Intern — Government Project**, DST Menstrual Hygiene
  App, BIT Mesra — Jul 2023–Apr 2024: DST-funded public health application
- **Python Developer Intern**, CodSoft, Remote — Sep–Oct 2023: five Python
  automation tools (sentiment analysis, data pipelines, process scheduling)
- **Senior Intern — BIT Noida Admission Drive**, BIT Mesra — May–Jul 2024
- **Marketing Intern — BIT Admission Campaign**, BIT Mesra — May–Jul 2023
- **Operations Intern — ICIEM Conference**, BIT Mesra — May–Jun 2023:
  logistics for 100+ international delegates

## Leadership & Activities

- Organiser, TEDx BIT Mesra — led end-to-end execution of the institute's
  inaugural TEDx event: logistics, sponsorship, website development,
  registration automation
- Head of Web Development, ICIEM 2025 & 2026 — conference portal
  development, paper submission pipelines, coordination for 100+
  international delegates across two editions
- Coordinator, IT Club, BIT Mesra — technical workshops, coding quizzes,
  skill-building sessions
- Coordinator, Literature Society, BIT Mesra — led writing/editing/
  publication drives, mentored junior writers, curated literary content
- Core Team Member, Entrepreneurship Club, BIT Mesra — internship
  campaigns, startup pitch events, entrepreneurship initiatives
- Member, News & Publication Society, BIT Mesra — authored/edited campus
  newsletters and institutional publications
- Sports: Gold medals in Volleyball, Kho-Kho, and Basketball; Silver medal
  in Table Tennis — BIT Noida inter-college competitions

## Technical Skills (reference for stack tags on case studies)

- **Languages:** Python, JavaScript, Java, HTML5, CSS3, SQL
- **Frameworks:** React.js, Node.js, Express.js, Next.js, Flask, FastAPI,
  Streamlit, MERN Stack, Frappe
- **Databases:** MongoDB, MySQL, PostgreSQL, SQLite, MariaDB
- **Salesforce:** Apex, Flows, Process Builder, Custom Objects,
  Agentforce, Lightning Apps, Data Modelling, Permission Sets
- **AI/ML:** Gradient Boosting, Random Forest, NLP, Computer Vision,
  Time-Series, Anomaly Detection, OpenAI API, LLaMA, scikit-learn
- **DevOps & Tools:** Git, GitHub, Docker, Vercel, Render, Railway, REST
  APIs, Google Apps Script, Figma, CI/CD, Agile/Scrum
- **Frontend:** Three.js, GSAP, responsive design, Core Web Vitals,
  structured data markup
- **ERP & Platform:** Frappe Framework, ERPNext, workflow automation,
  role-based workspaces, enterprise document lifecycle
