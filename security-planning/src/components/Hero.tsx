export function Hero() {
  return (
    <section className="section hero" aria-labelledby="hero-title">
      <p className="section__eyebrow">Household identity security planning</p>
      <h1 id="hero-title" className="hero__title">
        Know your exposure. Plan before crisis.
      </h1>
      <p className="section__lead hero__lead">
        Consent-first planning for households — inventory, recovery paths, annual
        review.
      </p>
      <div className="hero__actions">
        <a href="#pilot" className="btn btn--primary">
          Pilot application
        </a>
        <a href="#sample-report" className="btn btn--secondary">
          Sample deliverable
        </a>
      </div>
      <style>{`
        .hero {
          padding-top: 5rem;
          padding-bottom: 2.5rem;
        }
        .hero__title {
          font-size: clamp(2rem, 5vw, 2.75rem);
          max-width: 20ch;
          margin: 0 0 1rem;
        }
        .hero__lead {
          margin-bottom: 1.5rem;
          max-width: 38ch;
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