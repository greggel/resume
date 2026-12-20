const items = [
  {
    title: "No passwords or MFA stored",
    body: "We never collect login credentials, one-time codes, or device unlock secrets. Guidance happens alongside you, on your devices.",
  },
  {
    title: "Scope & consent",
    body: "Every lookup and recommendation is scoped in writing before work begins. You can narrow or pause the engagement at any time.",
  },
  {
    title: "Privacy",
    body: "Pilot applications are stored securely for review. We do not sell contact information. Deliverables stay between us unless you ask to share.",
  },
  {
    title: "Planning, not advice",
    body: "Materials support your decisions; they are not legal, tax, insurance, or investment advice. Consult licensed professionals for those domains.",
  },
  {
    title: "No guarantee",
    body: "No service can eliminate fraud or identity misuse. The goal is informed preparation and faster response — not a warranty of outcomes.",
  },
];

export function TrustSection() {
  return (
    <section className="section" id="trust" aria-labelledby="trust-title">
      <p className="section__eyebrow">Trust & boundaries</p>
      <h2 id="trust-title" className="section__title">
        Built for households, bounded like a planner
      </h2>
      <ul className="trust-list panel-grid panel-grid--2">
        {items.map((item) => (
          <li key={item.title} className="panel trust-item">
            <h3>{item.title}</h3>
            <p>{item.body}</p>
          </li>
        ))}
      </ul>
      <style>{`
        .trust-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        .trust-item h3 {
          font-size: 1.05rem;
          margin: 0 0 0.5rem;
        }
        .trust-item p {
          margin: 0;
          font-size: 0.92rem;
          color: var(--text-muted);
        }
      `}</style>
    </section>
  );
}