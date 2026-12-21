export function TrustSection() {
  return (
    <section className="section section--tight" id="trust" aria-labelledby="trust-title">
      <h2 id="trust-title" className="visually-hidden">
        Boundaries
      </h2>
      <ul className="trust-compact">
        <li>No passwords or MFA stored</li>
        <li>Planning only — not legal or financial advice</li>
        <li>No outcome guarantee</li>
      </ul>
      <style>{`
        .trust-compact {
          list-style: none;
          padding: 0;
          margin: 0;
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem 1.25rem;
          font-size: 0.78rem;
          color: var(--text-muted);
        }
        .trust-compact li::before {
          content: "·";
          margin-right: 0.35rem;
          color: var(--accent-soft);
        }
        .trust-compact li:first-child::before {
          content: "";
          margin: 0;
        }
        .visually-hidden {
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          border: 0;
        }
      `}</style>
    </section>
  );
}