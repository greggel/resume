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
        {open ? "▾" : "▸"} Fine print
      </button>
      {open && (
        <ul className="legal-footnotes__list">
          <li>
            Exposure review uses public sources for planning only — not for
            employment, housing, or credit decisions.
          </li>
          <li>Planning sessions are not legal or financial advice.</li>
          <li>No guarantee on outcomes. Not a licensed investigator or consumer reporting agency.</li>
        </ul>
      )}
      <style>{`
        .legal-footnotes {
          margin-top: 0.75rem;
          text-align: left;
          max-width: 36rem;
          margin-left: auto;
          margin-right: auto;
        }
        .legal-footnotes__toggle {
          background: none;
          border: none;
          color: var(--text-dim);
          font-size: 0.72rem;
          font-family: var(--font-mono);
          letter-spacing: 0.04em;
          padding: 0.25rem 0;
          cursor: pointer;
        }
        .legal-footnotes__toggle:hover {
          color: var(--accent-cyan);
        }
        .legal-footnotes__list {
          margin: 0.5rem 0 0;
          padding-left: 1rem;
          font-size: 0.68rem;
          line-height: 1.5;
          color: var(--text-dim);
        }
      `}</style>
    </div>
  );
}