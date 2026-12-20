export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="https://greggelman.com/" className="site-header__brand">
          Greg Gelman
        </a>
        <nav className="site-header__nav" aria-label="Primary">
          <a href="#offerings">Offerings</a>
          <a href="#sample-report">Sample report</a>
          <a href="#pilot">Pilot</a>
        </nav>
      </div>
      <style>{`
        .site-header {
          position: sticky;
          top: 0;
          z-index: 100;
          backdrop-filter: blur(12px);
          background: rgba(10, 12, 16, 0.85);
          border-bottom: 1px solid var(--border);
        }
        .site-header__inner {
          max-width: var(--max-width);
          margin: 0 auto;
          padding: 0.85rem 1.25rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }
        .site-header__brand {
          font-family: var(--font-serif);
          font-size: 1.1rem;
          text-decoration: none;
          color: var(--text-primary);
        }
        .site-header__nav {
          display: flex;
          gap: 1.25rem;
          font-size: 0.9rem;
        }
        .site-header__nav a {
          color: var(--text-muted);
          text-decoration: none;
        }
        .site-header__nav a:hover {
          color: var(--accent-warm);
        }
      `}</style>
    </header>
  );
}