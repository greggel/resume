export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="#" className="site-header__brand">
          <span className="site-header__logo">COVER</span>
          <span className="site-header__sub">security planning</span>
        </a>
        <nav className="site-header__nav" aria-label="Primary">
          <a href="#missions">Missions</a>
          <a href="#briefing">Briefing</a>
          <a href="#pilot">Pilot</a>
        </nav>
      </div>
      <style>{`
        .site-header {
          position: sticky;
          top: 0;
          z-index: 100;
          backdrop-filter: blur(14px);
          background: rgba(5, 6, 8, 0.88);
          border-bottom: 1px solid var(--border);
        }
        .site-header__inner {
          max-width: var(--max-width);
          margin: 0 auto;
          padding: 0.75rem 1.25rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 1rem;
        }
        .site-header__brand {
          display: flex;
          align-items: baseline;
          gap: 0.5rem;
          text-decoration: none;
          color: var(--text-primary);
        }
        .site-header__logo {
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 1rem;
          letter-spacing: 0.15em;
          color: var(--accent-cyan);
        }
        .site-header__sub {
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--text-dim);
        }
        .site-header__nav {
          display: flex;
          gap: 1.1rem;
          font-family: var(--font-mono);
          font-size: 0.75rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }
        .site-header__nav a {
          color: var(--text-muted);
          text-decoration: none;
        }
        .site-header__nav a:hover {
          color: var(--accent-cyan);
        }
      `}</style>
    </header>
  );
}