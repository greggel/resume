import { useEffect, useRef, useState } from "react";

const LINES: { text: string; delay: number; className?: string }[] = [
  { text: "$ cover brief --household demo", delay: 0, className: "term-cmd" },
  { text: "[INIT] consent gate .............. OK", delay: 350 },
  { text: "[SCAN] surface ................... 2 flags", delay: 750 },
  { text: "[LINK] recovery routes ........... 4", delay: 1150, className: "term-quest" },
  { text: "awaiting go ▸", delay: 1600, className: "term-done" },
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
      { threshold: 0.25 },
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
    <section ref={sectionRef} className="section section--tight" id="briefing" aria-label="Briefing terminal">
      <div className="terminal panel terminal-glitch" role="img" aria-hidden>
        <div className="terminal__chrome">
          <span />
          <span />
          <span />
          <span className="terminal__label">briefing.exe</span>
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
        .terminal {
          padding: 0;
          overflow: hidden;
          font-family: var(--font-mono);
          font-size: 0.74rem;
          line-height: 1.5;
        }
        .terminal__chrome {
          display: flex;
          align-items: center;
          gap: 6px;
          padding: 0.45rem 0.85rem;
          background: var(--bg-elevated);
          border-bottom: 1px solid var(--border);
        }
        .terminal__chrome span:nth-child(1),
        .terminal__chrome span:nth-child(2),
        .terminal__chrome span:nth-child(3) {
          width: 8px;
          height: 8px;
          border-radius: 50%;
        }
        .terminal__chrome span:nth-child(1) {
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
          font-size: 0.62rem;
          color: var(--text-dim);
          letter-spacing: 0.08em;
        }
        .terminal__body {
          margin: 0;
          padding: 0.85rem 1rem 1rem;
          color: var(--accent-green);
          min-height: 6.5rem;
        }
        .terminal__line {
          opacity: 0;
          animation: term-in 0.28s ease forwards;
        }
        .terminal__line.term-cmd {
          color: var(--text-primary);
        }
        .terminal__line.term-quest {
          color: var(--accent-amber);
        }
        .terminal__line.term-done {
          color: var(--accent-magenta);
          margin-top: 0.25rem;
        }
        .terminal__cursor {
          color: var(--accent-cyan);
          animation: blink 0.85s step-end infinite;
        }
      `}</style>
    </section>
  );
}