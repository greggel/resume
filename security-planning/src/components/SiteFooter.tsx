import { LegalFootnotes } from "./LegalFootnotes";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <p className="site-footer__tag">COVER · planning material only · pilot preview</p>
      <LegalFootnotes />
      <style>{`
        .site-footer {
          border-top: 1px solid var(--border);
          padding: 1.5rem 1.25rem 2.5rem;
          font-size: 0.75rem;
          color: var(--text-dim);
          text-align: center;
        }
        .site-footer__tag {
          margin: 0;
          font-family: var(--font-mono);
          letter-spacing: 0.06em;
          font-size: 0.68rem;
        }
      `}</style>
    </footer>
  );
}