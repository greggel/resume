import { useState } from "react";

export function LegalFootnotes() {
  const [open, setOpen] = useState(false);

  return (
    <div className="legal-footnotes">
      <button
        type="button"
        className="legal-footnotes__toggle"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {open ? (
          <span>
            Public intel for planning only — not employment/housing/credit · not legal or financial advice · no outcome
            guarantee · not a licensed investigator or CRA.
          </span>
        ) : (
          <span>Legal ▸ public-intel planning only · not advice · no guarantee</span>
        )}
      </button>
      <style>{`
        .legal-footnotes {
          margin-top: 0.5rem;
        }
        .legal-footnotes__toggle {
          background: none;
          border: none;
          color: var(--text-dim);
          font-size: 0.62rem;
          font-family: var(--font-mono);
          letter-spacing: 0.02em;
          padding: 0.2rem 0;
          cursor: pointer;
          line-height: 1.45;
          max-width: 40rem;
          margin: 0 auto;
          text-align: center;
        }
        .legal-footnotes__toggle:hover {
          color: var(--accent-cyan);
        }
      `}</style>
    </div>
  );
}