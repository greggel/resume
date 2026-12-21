import { LegalFootnotes } from "./LegalFootnotes";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <LegalFootnotes />
      <style>{`
        .site-footer {
          border-top: 1px solid var(--border);
          padding: 1rem 1.25rem 2rem;
          text-align: center;
        }
      `}</style>
    </footer>
  );
}