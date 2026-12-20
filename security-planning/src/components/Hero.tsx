export function Hero() {
  return (
    <section className="section hero" aria-labelledby="hero-title">
      <p className="section__eyebrow">Pilot season · limited slots</p>
      <h1 id="hero-title" className="hero__title">
        Map your exposure.
        <br />
        <span className="hero__accent">Play the long game.</span>
      </h1>
      <p className="section__lead hero__lead">
        Household identity ops — inventory, recovery routes, annual reset. You approve every step.
      </p>
      <div className="hero__stats" aria-hidden>
        <span>DIFFICULTY: real life</span>
        <span>MODE: co-op (household)</span>
      </div>
      <div className="hero__actions">
        <a href="#pilot" className="btn btn--primary">
          Apply for pilot spot
        </a>
        <a href="#sample-report" className="btn btn--secondary">
          Loot drop (sample)
        </a>
      </div>
      <style>{`
        .hero {
          padding-top: 4rem;
          padding-bottom: 2rem;
        }
        .hero__title {
          font-size: clamp(1.85rem, 5.5vw, 2.65rem);
          max-width: 22ch;
          margin: 0 0 1rem;
          line-height: 1.15;
        }
        .hero__accent {
          color: var(--accent-cyan);
        }
        .hero__lead {
          margin-bottom: 1.25rem;
          max-width: 36ch;
        }
        .hero__stats {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem 1.5rem;
          font-family: var(--font-mono);
          font-size: 0.68rem;
          letter-spacing: 0.08em;
          color: var(--text-dim);
          margin-bottom: 1.75rem;
        }
        .hero__actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.85rem;
        }
      `}</style>
    </section>
  );
}