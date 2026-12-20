const offerings = [
  {
    id: "personal",
    title: "Security plan",
    badge: "Pilot",
    body: "Household inventory and recovery — you approve each step. No passwords or MFA collected.",
  },
  {
    id: "exposure",
    title: "Exposure check",
    badge: "Public sources only",
    body: "Public information review for planning — not a background check or employment screening.",
  },
  {
    id: "business",
    title: "Business programs",
    badge: "Later",
    muted: true,
    body: "Executive and small-business playbooks after household pilots.",
  },
];

export function Offerings() {
  return (
    <section className="section" id="offerings" aria-labelledby="offerings-title">
      <h2 id="offerings-title" className="section__title">
        Offerings
      </h2>
      <div className="panel-grid panel-grid--3">
        {offerings.map((o) => (
          <article
            key={o.id}
            className={`panel offering${o.muted ? " offering--muted" : ""}`}
          >
            <span className={`badge${o.muted ? " badge--muted" : ""}`}>
              {o.badge}
            </span>
            <h3 className="offering__title">{o.title}</h3>
            <p className="offering__body">{o.body}</p>
          </article>
        ))}
      </div>
      <p className="offerings__disclaimer">
        Not a licensed private investigator or consumer-reporting service.
      </p>
      <style>{`
        .offering__title {
          font-size: 1.1rem;
          margin: 0.75rem 0 0.5rem;
        }
        .offering__body {
          margin: 0;
          font-size: 0.9rem;
          color: var(--text-muted);
        }
        .offering--muted {
          opacity: 0.72;
        }
        .offerings__disclaimer {
          margin-top: 1.25rem;
          font-size: 0.78rem;
          color: var(--text-muted);
        }
      `}</style>
    </section>
  );
}