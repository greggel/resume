export function SiteFooter() {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <p>© {year} Greg Gelman · Planning material only</p>
      <p className="site-footer__links">
        <a href="/me/">Personal card / resume</a>
        <span aria-hidden> · </span>
        <a href="https://resume.greggelman.com/">resume.greggelman.com</a>
      </p>
      <style>{`
        .site-footer {
          border-top: 1px solid var(--border);
          padding: 1.5rem 1.25rem 2.5rem;
          font-size: 0.8rem;
          color: var(--text-muted);
          text-align: center;
        }
        .site-footer p {
          margin: 0.25rem 0;
        }
        .site-footer__links a {
          color: var(--text-muted);
        }
      `}</style>
    </footer>
  );
}