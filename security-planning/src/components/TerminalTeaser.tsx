import { useEffect, useRef, useState } from "react";

const LINES: { text: string; delay: number; className?: string }[] = [
  { text: "$ cover brief --household chen_demo", delay: 0, className: "term-cmd" },
  { text: "[INIT] Consent gate ............ OK", delay: 400 },
  { text: "[SCAN] Public surface ......... 2 flags", delay: 900 },
  { text: "[PLAN] Recovery routes ........ 4 linked", delay: 1400 },
  { text: "[QUEST] carrier PIN · phrase · code word", delay: 2000, className: "term-quest" },
  { text: "[SAVE] Next review ............ Q1 2027", delay: 2600, className: "term-save" },
  { text: "briefing complete — awaiting your go", delay: 3200, className: "term-done" },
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
      { threshold: 0.3 },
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
      id="briefing"
      aria-labelledby="terminal-title"
    >
      <h2 id="terminal-title" className="section__title section__title--sm">
        Live briefing feed
      </h2>
      <div
        className="terminal panel"
        role="img"
        aria-label="Animated fictional planning session terminal output"
      >
        <div className="terminal__chrome">
          <span />
          <span />
          <span />
          <span className="terminal__label">~/missions/chen_demo.sh</span>
        </div>
        <pre className="terminal__body">
          {LINES.slice(0, visibleCount).map((line, i) => (
            <div key={i} className={`terminal__line ${line.className ?? ""}`}>
              {line.text}
            </div>
          ))}
          {started && visibleCount < LINES.length && (
            <span className="terminal__cursor" aria-hidden>
              ▌
            </span>
          )}
        </pre>
      </div>
      <style>{`
        .section__title--sm {
          font-size: 1.15rem;
        }
        .terminal {
          padding: 0;
          overflow: hidden;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          line-height: 1.55;
          box-shadow: 0 0 40px rgba(62, 232, 200, 0.08);
        }
        .terminal__chrome {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 0.55rem 1rem;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--border);
        }
        .terminal__chrome span:first-child,
        .terminal__chrome span:nth-child(2),
        .terminal__chrome span:nth-child(3) {
          width: 9px;
          height: 9px;
          border-radius: 50%;
        }
        .terminal__chrome span:first-child {
          background: #ff5f57;
        }
        .terminal__chrome span:nth-child(2) {
          background: #febc2e;
        }
        .terminal__chrome span:nth-child(3) {
          background: #28c840;
        }
        .terminal__label {
          margin-left: auto;
          color: var(--text-dim);
          font-size: 0.68rem;
        }
        .terminal__body {
          margin: 0;
          padding: 1rem 1rem 1.25rem;
          color: var(--accent-green);
          min-height: 9.5rem;
        }
        .terminal__line {
          opacity: 0;
          animation: term-in 0.3s ease forwards;
        }
        .terminal__line.term-cmd {
          color: var(--text-primary);
        }
        .terminal__line.term-quest {
          color: var(--accent-amber);
        }
        .terminal__line.term-save {
          color: var(--accent-cyan);
        }
        .terminal__line.term-done {
          color: var(--accent-magenta);
          margin-top: 0.35rem;
        }
        @keyframes term-in {
          from {
            opacity: 0;
            transform: translateX(-6px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        .terminal__cursor {
          color: var(--accent-cyan);
          animation: blink 0.9s step-end infinite;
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