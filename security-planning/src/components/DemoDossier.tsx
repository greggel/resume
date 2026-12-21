import { useEffect, useState } from "react";

const DOSSIER_LINES = [
  "$ cover dossier --tier visibility --demo",
  "[OSINT] broker hits ................ 6 (opt-out list)",
  "[BREACH] emails in dumps ........... 2 stale pw",
  "[STEAL]  infostealer exposure ...... clear",
  "[PASTE]  chatter ................... 0 matches",
  "[PLAY]   bank callback phrase · family code word",
  "— fictional run · your plan drives every step —",
];

export function DemoDossier() {
  const [open, setOpen] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!open) return;
    const id = window.setInterval(() => setTick((t) => t + 1), 2200);
    return () => clearInterval(id);
  }, [open]);

  return (
    <>
      <button
        type="button"
        className="btn btn--ghost demo-dossier__trigger"
        onClick={() => setOpen(true)}
      >
        View demo dossier
      </button>
      {open && (
        <div className="demo-dossier" role="dialog" aria-modal="true" aria-label="Demo dossier terminal">
          <button
            type="button"
            className="demo-dossier__backdrop"
            aria-label="Close"
            onClick={() => setOpen(false)}
          />
          <pre className="demo-dossier__panel terminal-glitch" data-glitch={tick % 2 === 0 ? "" : "1"}>
            {DOSSIER_LINES.map((line, i) => (
              <div key={i} className="demo-dossier__line">
                {line}
              </div>
            ))}
            <span className="demo-dossier__cursor" aria-hidden>
              ▌
            </span>
          </pre>
        </div>
      )}
      <style>{`
        .demo-dossier__trigger {
          margin-top: 0.5rem;
        }
        .demo-dossier {
          position: fixed;
          inset: 0;
          z-index: 300;
          display: grid;
          place-items: center;
          padding: 1rem;
        }
        .demo-dossier__backdrop {
          position: absolute;
          inset: 0;
          border: none;
          background: rgba(0, 0, 0, 0.88);
          cursor: pointer;
        }
        .demo-dossier__panel {
          position: relative;
          margin: 0;
          width: min(26rem, 92vw);
          padding: 1.1rem 1.2rem 1.35rem;
          font-family: var(--font-mono);
          font-size: 0.72rem;
          line-height: 1.55;
          color: var(--accent-green);
          background: #080c12;
          border: 1px solid var(--border-glow);
          border-radius: var(--radius);
          box-shadow: 0 0 48px rgba(255, 77, 166, 0.15), 0 0 80px rgba(62, 232, 200, 0.1);
        }
        .demo-dossier__line:nth-child(6) {
          color: var(--accent-magenta);
        }
        .demo-dossier__line:last-of-type {
          margin-top: 0.5rem;
          color: var(--text-dim);
          font-size: 0.65rem;
        }
        .demo-dossier__cursor {
          color: var(--accent-cyan);
          animation: blink 0.85s step-end infinite;
        }
      `}</style>
    </>
  );
}