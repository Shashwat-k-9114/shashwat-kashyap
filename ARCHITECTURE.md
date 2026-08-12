# ARCHITECTURE.md

Reference for the current site structure — "Full Ink & Paper Dossier."
Read this instead of re-describing the site in prompts.

## Concept

A terminal gateway landing page hands off to five tactile paper-dossier
sections. Two registers total:

1. **Terminal** — `/` only. Near-black, monospace, green terminal text.
   Boot-typing intro → menu → a brief "searching the archive" flicker
   sequence on selection, then routes to the section. Both the boot
   intro and the search sequence are skippable (any key or click).
2. **Paper** — everything else. Cream/off-white background with a
   CSS-only grain texture, real readable body copy (Inter), one signature
   physical interaction per section (Experience is the deliberate
   exception — see below). A handwritten font (Caveat) is used only for
   sticky-note/margin-note accents, never for primary copy.

## Routes

| Route | Section | Source content in CONTENT.md |
|---|---|---|
| `/` | Terminal gateway | Identity (positioning line only) |
| `/education` | Education & Honours | Citations + Credentials Strip |
| `/literary-file` | The Literary File | The Literary File + 2 of 7 Leadership bullets |
| `/experience` | Experience (employment history) | Professional Experience |
| `/projects` | Projects (case studies + additional work) | Case Studies + Additional Work |
| `/freelance` | Freelance / Business | Freelance & Client Delivery + 2 of 7 Leadership bullets |

**Experience vs. Projects is a real content split, not a naming
variant.** Experience is company/title/dates/responsibilities — the
personnel-record timeline. Projects is the four flagship case studies
(problem/architecture/built/outcome) plus the lighter-treatment
additional-work grid. Don't merge them back — cross-link with plain text
("see Projects for the full case study") where a role and a case study
describe the same engagement (e.g. the AA2IT PPO role and the Oversight
Revenue Cloud case study).

`SECTIONS` in `src/lib/sections.ts` is the single source of truth for
route/label/key across the terminal menu, `SectionNav`, and any future
consumer — don't redeclare a parallel menu array, import from there.

## Navigation

Two independent nav mechanisms, both required — don't remove either:

- **`SectionNav`** (`src/components/dossier/SectionNav.tsx`) — a "Other
  Exhibits" strip at the bottom of every section page, linking to the
  other four sections plus back to the terminal. Auto-rendered inside
  `PaperShell` (client component, reads the current route via
  `usePathname()`, no prop needed); `/literary-file` renders it manually
  since it doesn't use `PaperShell`. This is how a visitor moves between
  sections without going back through the terminal each time.
- **Visited-section markers** — the terminal menu shows a `✓` next to
  any section already visited this browser (persisted in
  `localStorage` under `dossier-visited-sections`, read via
  `useSyncExternalStore` for SSR-safety — do not swap this back to a
  `useEffect` + `setState` pattern, that trips the
  `react-hooks/set-state-in-effect` lint rule and was deliberately
  avoided). Visited state is written in `goToSection` at the moment a
  selection is made, not on page-load of the destination — the terminal
  is about to navigate away anyway, so there's no need for the write to
  trigger a re-render before it does.

## Physical-interaction convention per section

Each paper section has at most one signature interaction — don't stack
more onto a section, and don't drop a new interaction type into an
existing section without removing the old one. Every reveal mechanism
must show the **complete** revealed content with no clipping — prefer
a `grid-template-rows: 0fr → 1fr` accordion (see `IndexCard`,
`ManilaFolder`) over an absolutely-positioned peek-behind layer, since
the accordion's height comes from real document flow and can't clip
long text the way a fixed-height overlay can.

- **Education** (`IndexCard`) — award clipped to the page with a CSS/SVG
  paperclip. Tap expands an accordion below the card to reveal the full
  stamped citation text.
- **Literary File** (`FolderTab` + `TornCard`) — section entry is a paper
  folder tab (decorative, non-interactive). The "published in" credits
  are a torn-edge card, sized generously (`max-w-2xl`, larger serif
  type) so the section carries real visual weight; tap peels it aside
  (percentage-based transform, not a fixed pixel offset, so it clears
  the sticky note underneath at any card width) to reveal a handwritten
  margin note. The margin note's own resting position is a fixed offset
  (not percentage) — on mobile it stays a small inset from the edge
  (`right-2`) rather than bleeding off-screen the way it does at `sm:`
  and above (`sm:-right-12`); if you change the page's horizontal
  padding (`px-6`), re-check this doesn't drift back to flush-with-edge.
  Poem/article body copy (when sourced) should render in `font-serif`
  (Newsreader) — the "book register" survives as a typographic choice
  within the paper section, not a separate color palette.
- **Experience** — intentionally plain: a chronological timeline (left
  rule + dot markers), no interaction gimmick. This is a personnel
  record, not a pitch; correctness and scannability matter more than a
  physical flourish here.
- **Projects** (`ManilaFolder` + `StickyNote`) — each of the four
  flagship case studies is a manila folder; tap opens an accordion to
  reveal the full problem/architecture/built/outcome text. A
  `StickyNote` with a short handwritten annotation is always visible,
  pinned to the folder, independent of open/close state. The Additional
  Work grid below is intentionally non-interactive (lighter treatment).
- **Freelance** (`RolodexCard`) — client cards rest at a slight rotation
  (rolodex-stack feel). Tap brings a card to the front (straightens,
  lifts, scales) and its link brightens from muted to accent color. The
  card root is a `div[role=button]`, not a `<button>` — the link inside
  is a real `<a>` with `stopPropagation` on click, since nesting an
  `<a>` inside a `<button>` is invalid HTML and silently breaks the
  link. The link is never `opacity-0` — it stays visible (just muted)
  at rest, because a fully-hidden-but-still-focusable link is a
  keyboard-accessibility trap (tabbing to it shows nothing on screen).
  If a future section needs both a card-level tap interaction and a
  real inner link, follow this pattern rather than a nested-button one.

All interactions support both click/tap and keyboard (native `<button>`
semantics, or explicit `role="button"` + `tabIndex` + Enter/Space
handling for non-button roots) — no hover-only logic. Terminal menu
items additionally sync their `selected` highlight to keyboard focus
(`onFocus`, not just `onMouseEnter`), so Tab-only navigation shows the
same `›` indicator a mouse user would see.

## Terminal gateway detail (`src/app/page.tsx`)

Three phases: `typing` (boot) → `menu` → `searching` (per selection,
before navigating).

- **Boot**: types `BOOT_LINES` character-by-character, including a
  `SUBJECT: ...` line carrying CONTENT.md's positioning line — this is
  the only place on the site that states the professional summary, so
  don't delete it without putting that content somewhere else. Any
  keydown or click during this phase calls `skipTyping()`, which jumps
  straight to the full text and `menu` phase.
- **Menu**: arrow keys + Enter, digit-key shortcuts (matched against
  `SECTIONS[].key`, not a hardcoded list — scales automatically if the
  menu grows), and click/tap all call `selectOption`.
- **Searching**: on selection, prints a short "QUERYING RECORDS... /
  CROSS-REFERENCING 47 SOURCES... / MATCH FOUND: FILE [X]" sequence via
  staggered `setTimeout`s (each line gets the `.flicker-in` CSS
  animation), then navigates via `goToSection`. Total time is
  deliberately short (~900ms with the current `SEARCH_STEP_MS`/
  `SEARCH_TAIL_MS` constants) — this is flavor, not a loading screen.
  Any keydown/click calls `skipSearching()`, which clears the pending
  timeouts and navigates immediately. The pending timeout IDs live in
  `searchTimeoutsRef` — if you add more steps to the sequence, make
  sure they're pushed into that ref or skip won't cancel them.

## File map

- `src/app/page.tsx` — terminal gateway
- `src/lib/sections.ts` — shared `SECTIONS` data (route/label/key),
  single source of truth for both the terminal menu and `SectionNav`
- `src/app/education/`, `src/app/literary-file/`, `src/app/experience/`,
  `src/app/projects/`, `src/app/freelance/` — the five sections
- `src/components/dossier/PaperShell.tsx` — shared cream-paper page
  wrapper (grain texture, back-to-terminal link, exhibit tag + title,
  `SectionNav` footer). Not used by `/literary-file`, which needs the
  `FolderTab` header instead of `PaperShell`'s plain title, and so
  renders `SectionNav` manually at the bottom of its own layout.
- `src/components/dossier/SectionNav.tsx` — the "other exhibits" footer
  nav, client component (`usePathname`)
- `src/components/dossier/IndexCard.tsx` — Education's paperclip card
- `src/components/dossier/ManilaFolder.tsx` + `StickyNote.tsx` —
  Projects' folders and their pinned notes
- `src/components/dossier/FolderTab.tsx` + `TornCard.tsx` — Literary
  File's tab header and peel-reveal credits card
- `src/components/dossier/RolodexCard.tsx` — Freelance's stacked cards
- `/experience/page.tsx` has no dedicated component — its timeline is
  simple enough to stay inline in the page file

## Design tokens (`src/app/globals.css`)

- `--color-terminal*` — near-black + green, landing page only.
  `--color-terminal-green-dim` is `#35a05e` (not the original `#1f7a42`
  — that failed WCAG AA contrast at 3.74:1 against the terminal
  background; the current value clears 6:1). Don't apply extra opacity
  on top of this color for "even more muted" text — the original
  `/70`-opacity skip-hint fell to 2.37:1 contrast, which is why it was
  removed. If something needs to look more subdued, use a different
  token or accept the token's contrast floor.
- `--color-paper*` — cream/ink/muted/line + `--color-paper-accent`
  (stamp-ink red), used by all five sections. `--color-paper-muted` is
  `#5c5145` (not the original `#6b5f52` — that failed WCAG AA at 3.8:1
  against `ManilaFolder`'s hardcoded tan header background `#d9c9a3`;
  the current value clears 4.7:1 there and improved margin everywhere
  else it's used too). If you introduce another hardcoded background
  color for a new component, check `--color-paper-muted` and
  `--color-paper-accent` against it before shipping — the shared tokens
  aren't guaranteed to pass against a color that wasn't part of their
  original design.
- Fonts (`src/app/layout.tsx`, via `next/font/google`): `--font-mono`
  (IBM Plex Mono, weight 400 only — grep confirmed no `font-medium`/
  `font-semibold` is ever combined with `font-mono` anywhere in `src`,
  so the previously-loaded 500/600 weights were dead payload),
  `--font-sans` (Inter, variable — genuinely used at multiple weights,
  a variable font is the right call here), `--font-serif` (Newsreader,
  variable, normal+italic — reserved for literary body copy),
  `--font-hand` (Caveat, weight 500 only, same reasoning as Plex Mono —
  sticky notes and margin scribbles only, never given an explicit
  weight class). Before adding a font-weight class to mono or hand
  text, add that weight back to the `next/font` config first — it
  isn't loaded.
- `.paper-grain` utility — inline SVG `feTurbulence` data-URI, no image
  asset, applied via `::after` at low opacity with `mix-blend-mode:
  multiply`
- `.flicker-in` utility — CSS-only keyframe for the terminal's search
  sequence, no JS animation library

## Dependencies

`gsap` was removed (Aug 2026 audit) — it was in `package.json` from the
original brief's stack list but never actually imported anywhere; all
motion on this site is CSS transitions/animations plus `setTimeout`
sequencing in the terminal. Don't re-add it speculatively — if a future
interaction genuinely needs a JS animation library, add it when that
interaction is actually being built, not ahead of time.

## Known gaps / open items

Deliberately left unfixed — flagged here rather than silently skipped:

- **No poem/article text sourced yet for the Literary File.**
  CONTENT.md only has the "published in" venue list. The section says
  so explicitly rather than inventing text. Source real writing samples
  before building out a page-swipe reading component.
- **No contact method or resume/CV download anywhere on the site.**
  CONTENT.md's Identity section has an email
  (kashyapshashwat77@gmail.com) that is not rendered anywhere. This was
  confirmed missing during the Aug 2026 audit and left as-is on
  instruction — add only when explicitly asked, not as a drive-by fix.
- **3 of 7 CONTENT.md "Leadership & Activities" bullets have no home.**
  TEDx Organiser and ICIEM Head-of-Web-Dev were folded into the
  matching Freelance cards' copy (Aug 2026 audit) since they describe
  the same deliverables from a leadership angle. IT Club Coordinator,
  Entrepreneurship Club Core Team, and the sports medals don't overlap
  with any existing project or citation — representing them well would
  need a new structural section (a 6th `/leadership`-style route, or a
  rework of an existing one), which is a scope decision beyond a polish
  pass. Flagging rather than bolting them onto a section where they'd
  dilute that section's identity.

## Superseded

The earlier "dossier / book two-register" concept (dark dossier +
separate cream book palette, EXHIBIT nav grid on a Cover/Home page) has
been fully replaced by the terminal-gateway + single-paper-register
concept above. An even earlier 3D "Explorable World" concept (R3F/Rapier,
documented in a since-deleted `SCENE.md`) preceded both and no longer
applies. Experience and Projects were a single merged "Experience"
section (case studies only, no real employment history) until a later
revision split them.
