export function PricingHypothesis() {
  return (
    <section className="section section--tight" aria-labelledby="pricing-title">
      <div className="panel pricing">
        <span className="badge">Pricing hypothesis — not a quote</span>
        <h2 id="pricing-title" className="pricing__title">
          Pilot economics (subject to change)
        </h2>
        <p className="pricing__row">
          <strong>$499</strong>
          <span>one-time concierge pilot — discovery, deliverable, walkthrough</span>
        </p>
        <p className="pricing__row">
          <strong>$29/mo</strong>
          <span>optional care plan — check-in, review reminders, light monitoring guidance</span>
        </p>
        <p className="pricing__note">
          Pilot applicants will receive actual pricing before any commitment. No
          payment is collected on this page.
        </p>
      </div>
      <style>{`
        .pricing__title {
          margin: 0.75rem 0 1.25rem;
          font-size: 1.35rem;
        }
        .pricing__row {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 1rem 1.5rem;
          align-items: baseline;
          margin: 0.65rem 0;
          color: var(--text-muted);
        }
        .pricing__row strong {
          font-family: var(--font-serif);
          font-size: 1.5rem;
          color: var(--accent-warm);
          font-weight: 500;
        }
        .pricing__note {
          margin: 1.25rem 0 0;
          font-size: 0.8rem;
          color: var(--text-muted);
        }
      `}</style>
    </section>
  );
}