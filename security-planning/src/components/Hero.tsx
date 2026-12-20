export function Hero() {
  return (
    <section className="section hero" aria-labelledby="hero-title">
      <p className="section__eyebrow">Household identity security planning</p>
      <h1 id="hero-title" className="hero__title">
        Plan your family&apos;s digital exposure{" "}
        <em>before</em> something goes wrong.
      </h1>
      <p className="section__lead hero__lead">
        A financial-planner-style engagement: inventory what matters, document
        decisions in a living plan, and schedule an annual review — not a panic
        cleanup after fraud.
      </p>
      <div className="hero__actions">
        <a href="#pilot" className="btn btn--primary">
          Apply for a pilot spot
        </a>
        <a href="#sample-report" className="btn btn--secondary">
          View sample deliverable
        </a>
      </div>
      <style>{`
        .hero {
          padding-top: 5rem;
          padding-bottom: 3rem;
        }
        .hero__title {
          font-size: clamp(2rem, 5vw, 3rem);
          max-width: 18ch;
          margin: 0 0 1.25rem;
        }
        .hero__title em {
          font-style: italic;
          color: var(--accent-warm);
        }
        .hero__lead {
          margin-bottom: 2rem;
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