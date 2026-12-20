export function PricingHypothesis() {
  return (
    <section className="section section--tight" aria-labelledby="pricing-title">
      <div className="panel pricing">
        <h2 id="pricing-title" className="pricing__title">
          Pilot pricing <span className="pricing__hint">(hypothesis)</span>
        </h2>
        <p className="pricing__row">
          <strong>$499</strong> discovery + deliverable
        </p>
        <p className="pricing__row">
          <strong>$29/mo</strong> optional check-ins
        </p>
        <p className="pricing__note">No payment on this page.</p>
      </div>
      <style>{`
        .pricing {
          padding: 1.25rem 1.5rem;
        }
        .pricing__title {
          margin: 0 0 0.75rem;
          font-size: 1.1rem;
        }
        .pricing__hint {
          font-weight: 400;
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .pricing__row {
          margin: 0.35rem 0;
          font-size: 0.9rem;
          color: var(--text-muted);
        }
        .pricing__row strong {
          font-family: var(--font-serif);
          color: var(--accent-warm);
          font-weight: 500;
          margin-right: 0.5rem;
        }
        .pricing__note {
          margin: 0.75rem 0 0;
          font-size: 0.75rem;
          color: var(--text-muted);
        }
      `}</style>
    </section>
  );
}