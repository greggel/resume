import { useEffect, useRef, useState } from "react";

const LINES: { text: string; delay: number }[] = [
  { text: "► Household planning session — fictional preview", delay: 0 },
  { text: "  Mapping: 4 adults · 2 shared devices · 1 aging parent line", delay: 400 },
  { text: "  ✓ Recovery contacts documented (paper + encrypted backup)", delay: 900 },
  { text: "  ✓ Public listings: 2 profiles flagged for household review", delay: 1400 },
  { text: "  → Hardening: carrier PIN, bank callback phrase, scam code word", delay: 2000 },
  { text: "  → Annual review scheduled · next window: March 2027", delay: 2600 },
  { text: "", delay: 3000 },
  { text: "  Ready to start your plan? Apply for a pilot spot below.", delay: 3200 },
];

export function TerminalTeaser() {
  const [visibleCount, setVisibleCount] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setStarted(true);
      },
      { threshold: 0.35 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!started) return;
    let cancelled = false;
    const timers: number[] = [];
    LINES.forEach((line, i) => {
      timers.push(
        window.setTimeout(() => {
          if (!cancelled) setVisibleCount(i + 1);
        }, line.delay),
      );
    });
    return () => {
      cancelled = true;
      timers.forEach(clearTimeout);
    };
  }, [started]);

  return (
    <section
      ref={sectionRef}
      className="section section--tight"
      aria-labelledby="terminal-title"
    >
      <p className="section__eyebrow">Session preview</p>
      <h2 id="terminal-title" className="section__title">
        What planning output feels like
      </h2>
      <div className="terminal panel" role="img" aria-label="Animated fictional planning session output">
        <div className="terminal__chrome">
          <span />
          <span />
          <span />
          <span className="terminal__label">planning-session.log</span>
        </div>
        <pre className="terminal__body">
          {LINES.slice(0, visibleCount).map((line, i) => (
            <div key={i} className="terminal__line">
              {line.text || "\u00A0"}
            </div>
          ))}
          {started && visibleCount < LINES.length && (
            <span className="terminal__cursor" aria-hidden>
              █
            </span>
          )}
        </pre>
      </div>
      <style>{`
        .terminal {
          padding: 0;
          overflow: hidden;
          font-family: var(--font-mono);
          font-size: 0.82rem;
          line-height: 1.55;
        }
        .terminal__chrome {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 0.65rem 1rem;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--border);
        }
        .terminal__chrome span:first-child,
        .terminal__chrome span:nth-child(2),
        .terminal__chrome span:nth-child(3) {
          width: 10px;
          height: 10px;
          border-radius: 50%;
          background: var(--accent-soft);
        }
        .terminal__chrome span:first-child {
          background: #8b5a5a;
        }
        .terminal__chrome span:nth-child(2) {
          background: #8b7a5a;
        }
        .terminal__chrome span:nth-child(3) {
          background: #5a7a6b;
        }
        .terminal__label {
          margin-left: auto;
          color: var(--text-muted);
          font-size: 0.72rem;
        }
        .terminal__body {
          margin: 0;
          padding: 1.25rem 1rem 1.5rem;
          color: #b8c4d4;
          min-height: 12rem;
        }
        .terminal__line {
          opacity: 0;
          animation: term-in 0.35s ease forwards;
        }
        @keyframes term-in {
          from {
            opacity: 0;
            transform: translateY(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .terminal__cursor {
          color: var(--accent-warm);
          animation: blink 1s step-end infinite;
        }
        @keyframes blink {
          50% {
            opacity: 0;
          }
        }
      `}</style>
    </section>
  );
}