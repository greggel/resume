export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <p>
        © {year} Greg Gelman. Planning and educational material only — not legal,
        financial, or investigative services.
      </p>
      <p className="site-footer__links">
        <a href="https://greggelman.com/">Personal site</a>
        <span aria-hidden> · </span>
        <a href="#trust">Privacy &amp; scope</a>
      </p>
      <style>{`
        .site-footer {
          border-top: 1px solid var(--border);
          padding: 2rem 1.25rem 3rem;
          font-size: 0.85rem;
          color: var(--text-muted);
          text-align: center;
        }
        .site-footer p {
          margin: 0.35rem 0;
          max-width: 36rem;
          margin-left: auto;
          margin-right: auto;
        }
        .site-footer__links a {
          color: var(--text-muted);
        }
      `}</style>
    </footer>
  );
}