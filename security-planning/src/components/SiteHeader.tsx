export function SiteHeader() {
  const xpPct = 34;
  return (
    <header className="site-header">
      <div className="site-header__inner">
        <a href="#" className="site-header__brand" aria-label="COVER home">
          <span className="site-header__logo glitch-text" data-text="COVER">
            COVER
          </span>
        </a>
        <div className="xp-bar" aria-hidden>
          <span className="xp-bar__label">XP</span>
          <XpFill pct={xpPct} />
          <span className="xp-bar__val">{xpPct}%</span>
        </div>
        <a href="#pilot" className="site-header__cta">
          Pilot
        </a>
      </div>
      <style>{`
        .site-header {
          position: sticky;
          top: 0;
          z-index: 100;
          backdrop-filter: blur(14px);
          background: rgba(5, 6, 8, 0.9);
          border-bottom: 1px solid var(--border);
        }
        .site-header__inner {
          max-width: var(--max-width);
          margin: 0 auto;
          padding: 0.55rem 1.25rem;
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }
        .site-header__brand {
          text-decoration: none;
          flex-shrink: 0;
        }
        .site-header__logo {
          font-family: var(--font-mono);
          font-weight: 700;
          font-size: 0.95rem;
          letter-spacing: 0.18em;
          color: var(--accent-cyan);
        }
        .xp-bar {
          flex: 1;
          display: flex;
          align-items: center;
          gap: 0.45rem;
          min-width: 0;
        }
        .xp-bar__label,
        .xp-bar__val {
          font-family: var(--font-mono);
          font-size: 0.58rem;
          color: var(--text-dim);
          letter-spacing: 0.1em;
        }
        .xp-bar__track {
          flex: 1;
          height: 6px;
          background: var(--bg-elevated);
          border-radius: 99px;
          overflow: hidden;
          border: 1px solid var(--border);
        }
        .xp-bar__fill {
          height: 100%;
          background: linear-gradient(90deg, var(--accent-magenta), var(--accent-cyan));
          box-shadow: 0 0 12px rgba(62, 232, 200, 0.5);
          transition: width 0.6s ease;
        }
        .site-header__cta {
          font-family: var(--font-mono);
          font-size: 0.68rem;
          text-transform: uppercase;
          letter-spacing: 0.1em;
          color: var(--accent-magenta);
          text-decoration: none;
          flex-shrink: 0;
        }
        .site-header__cta:hover {
          color: var(--accent-cyan);
        }
      `}</style>
    </header>
  );
}

function XpFill({ pct }: { pct: number }) {
  return (
    <div className="xp-bar__track">
      <div className="xp-bar__fill" style={{ width: `${pct}%` }} />
    </div>
  );
}