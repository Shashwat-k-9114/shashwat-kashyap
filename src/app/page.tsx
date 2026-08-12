"use client";

import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { useRouter } from "next/navigation";
import { SECTIONS } from "@/lib/sections";

const BOOT_LINES = [
  "INITIALIZING ARCHIVE...",
  "ACCESS GRANTED",
  "ACCESSING FILE: SHASHWAT_KASHYAP.DOSSIER",
  "STATUS: ACTIVE — CLEARANCE: PUBLIC",
  "SUBJECT: ENTERPRISE SOFTWARE ENGINEER — SALESFORCE AGENTFORCE SPECIALIST",
];

const VISITED_STORAGE_KEY = "dossier-visited-sections";

const SEARCH_STEP_MS = 260;
const SEARCH_TAIL_MS = 350;

type Phase = "typing" | "menu" | "searching";

// No cross-tab reactivity needed — each fresh mount of "/" re-reads
// localStorage, which is all the visited-marker feature needs.
function subscribeVisited() {
  return () => {};
}

function getVisitedSnapshot() {
  try {
    return localStorage.getItem(VISITED_STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getVisitedServerSnapshot() {
  return "[]";
}

export default function Home() {
  const router = useRouter();
  const [lineIndex, setLineIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("typing");
  const [selected, setSelected] = useState(0);
  const [searchLines, setSearchLines] = useState<string[]>([]);
  const navigatingRef = useRef(false);
  const searchTimeoutsRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const visitedRaw = useSyncExternalStore(
    subscribeVisited,
    getVisitedSnapshot,
    getVisitedServerSnapshot,
  );
  const visited = useMemo(
    () => new Set(JSON.parse(visitedRaw) as string[]),
    [visitedRaw],
  );

  // Boot typing animation
  useEffect(() => {
    if (phase !== "typing") return;
    if (lineIndex >= BOOT_LINES.length) {
      const t = setTimeout(() => setPhase("menu"), 300);
      return () => clearTimeout(t);
    }
    const currentLine = BOOT_LINES[lineIndex];
    if (charIndex < currentLine.length) {
      const t = setTimeout(() => setCharIndex((c) => c + 1), 18);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => {
      setLineIndex((l) => l + 1);
      setCharIndex(0);
    }, 280);
    return () => clearTimeout(t);
  }, [phase, lineIndex, charIndex]);

  const skipTyping = useCallback(() => {
    const lastLine = BOOT_LINES[BOOT_LINES.length - 1];
    setLineIndex(BOOT_LINES.length - 1);
    setCharIndex(lastLine.length);
    setPhase("menu");
  }, []);

  // Skip boot typing on any key or click
  useEffect(() => {
    if (phase !== "typing") return;
    const skip = () => skipTyping();
    const onKey = (e: KeyboardEvent) => {
      e.preventDefault();
      skip();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("click", skip);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("click", skip);
    };
  }, [phase, skipTyping]);

  const goToSection = useCallback(
    (href: string) => {
      try {
        const current = new Set(
          JSON.parse(getVisitedSnapshot()) as string[],
        );
        current.add(href);
        localStorage.setItem(
          VISITED_STORAGE_KEY,
          JSON.stringify([...current]),
        );
      } catch {
        // localStorage unavailable — visited markers just won't persist
      }
      router.push(href);
    },
    [router],
  );

  const selectOption = useCallback(
    (index: number) => {
      if (navigatingRef.current) return;
      navigatingRef.current = true;
      setSelected(index);
      setSearchLines([]);
      setPhase("searching");

      const label = SECTIONS[index].label;
      const lines = [
        "QUERYING RECORDS...",
        "CROSS-REFERENCING 47 SOURCES...",
        `MATCH FOUND: FILE [${label}]`,
      ];

      searchTimeoutsRef.current = lines.map((line, i) =>
        setTimeout(() => {
          setSearchLines((prev) => [...prev, line]);
        }, i * SEARCH_STEP_MS),
      );
      searchTimeoutsRef.current.push(
        setTimeout(
          () => {
            goToSection(SECTIONS[index].href);
          },
          lines.length * SEARCH_STEP_MS + SEARCH_TAIL_MS,
        ),
      );
    },
    [goToSection],
  );

  const skipSearching = useCallback(() => {
    searchTimeoutsRef.current.forEach(clearTimeout);
    goToSection(SECTIONS[selected].href);
  }, [goToSection, selected]);

  // Skip search sequence on any key or click
  useEffect(() => {
    if (phase !== "searching") return;
    const onKey = (e: KeyboardEvent) => {
      e.preventDefault();
      skipSearching();
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("click", skipSearching);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("click", skipSearching);
    };
  }, [phase, skipSearching]);

  useEffect(() => {
    if (phase !== "menu") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelected((s) => (s + 1) % SECTIONS.length);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelected((s) => (s - 1 + SECTIONS.length) % SECTIONS.length);
      } else if (e.key === "Enter") {
        e.preventDefault();
        selectOption(selected);
      } else if (SECTIONS.some((item) => item.key === e.key)) {
        selectOption(SECTIONS.findIndex((item) => item.key === e.key));
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [phase, selected, selectOption]);

  const typedLines = BOOT_LINES.map((line, i) => {
    if (i < lineIndex) return line;
    if (i === lineIndex) return line.slice(0, charIndex);
    return "";
  });

  return (
    <main className="flex min-h-screen flex-1 flex-col items-center justify-center bg-terminal px-6 py-16 font-mono text-terminal-green">
      <div className="w-full max-w-xl">
        {phase !== "searching" && (
          <div aria-live="polite" className="space-y-1 text-sm sm:text-base">
            {typedLines.map((text, i) =>
              i <= lineIndex ? (
                <p key={i}>
                  <span className="text-terminal-green-dim">&gt;</span> {text}
                  {phase === "typing" && i === lineIndex && (
                    <span className="animate-pulse">▍</span>
                  )}
                </p>
              ) : null,
            )}
          </div>
        )}

        {phase === "typing" && (
          <p className="mt-6 text-xs text-terminal-green-dim">
            tap or press any key to skip
          </p>
        )}

        {phase === "menu" && (
          <div className="mt-8 border-t border-terminal-line pt-6">
            <p className="mb-4 text-sm text-terminal-green-dim sm:text-base">
              SELECT AN OPTION — ↑↓ + ENTER, OR TAP
            </p>
            <ul aria-label="Section menu">
              {SECTIONS.map((item, i) => (
                <li key={item.key}>
                  <button
                    type="button"
                    aria-current={selected === i ? "true" : undefined}
                    onMouseEnter={() => setSelected(i)}
                    onFocus={() => setSelected(i)}
                    onClick={() => selectOption(i)}
                    className={`flex w-full items-center gap-3 px-2 py-3 text-left text-sm transition-colors sm:text-base ${
                      selected === i
                        ? "bg-terminal-raised text-terminal-green"
                        : "text-terminal-green-dim"
                    }`}
                  >
                    <span className="w-3">{selected === i ? "›" : ""}</span>
                    <span>
                      [{item.key}] {item.label}
                      {visited.has(item.href) && (
                        <span className="ml-2" aria-label="already viewed">
                          ✓
                        </span>
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}

        {phase === "searching" && (
          <div aria-live="polite" className="space-y-1 text-sm sm:text-base">
            {searchLines.map((line, i) => (
              <p key={i} className="flicker-in">
                <span className="text-terminal-green-dim">&gt;</span> {line}
              </p>
            ))}
            <p className="mt-6 text-xs text-terminal-green-dim">
              tap or press any key to skip
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
