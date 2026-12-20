const offerings = [
  {
    id: "personal",
    title: "Personal / Family Security Plan",
    badge: "Concierge pilot",
    body: (
      <>
        A consent-based planning engagement for you and your household. We map
        accounts, devices, and recovery paths; you approve every step. This is{" "}
        <strong>not</strong> surveillance, covert monitoring, or credentials
        collection — we do not ask for passwords or MFA codes.
      </>
    ),
  },
  {
    id: "exposure",
    title: "Public-Source Exposure Check",
    badge: "Public information only",
    body: (
      <>
        A structured review of <em>publicly available</em> information that could
        help someone impersonate or target your household. This is{" "}
        <strong>not</strong> a background check, consumer report, or employment /
        housing / credit screening. Results are planning inputs, not adverse
        action reports.
      </>
    ),
  },
  {
    id: "business",
    title: "Business & Public-Figure Programs",
    badge: "Coming later",
    muted: true,
    body: (
      <>
        Executive and small-business playbooks with comms templates and vendor
        coordination. Waitlist opens after household pilots validate the
        deliverable format.
      </>
    ),
  },
];

export function Offerings() {
  return (
    <section className="section" id="offerings" aria-labelledby="offerings-title">
      <p className="section__eyebrow">What we offer</p>
      <h2 id="offerings-title" className="section__title">
        Three paths, one planning philosophy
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
        Greg Gelman is not a licensed private investigator and does not provide
        licensed investigative, process-service, or consumer-reporting services.
      </p>
      <style>{`
        .offering__title {
          font-size: 1.2rem;
          margin: 0.85rem 0 0.65rem;
        }
        .offering__body {
          margin: 0;
          font-size: 0.95rem;
          color: var(--text-muted);
        }
        .offering__body strong {
          color: var(--text-primary);
        }
        .offering--muted {
          opacity: 0.72;
        }
        .offerings__disclaimer {
          margin-top: 2rem;
          font-size: 0.8rem;
          color: var(--text-muted);
          max-width: 48rem;
        }
      `}</style>
    </section>
  );
}