const missions = [
  { id: "plan", level: "01", title: "Security plan", live: true, line: "Inventory + recovery playbook — no password vaulting." },
  { id: "scan", level: "02", title: "Exposure scan", live: true, line: "Public-surface intel for your plan, not a credit score." },
  { id: "team", level: "03", title: "Team run", live: false, line: "Exec campaigns unlock after household pilots clear." },
];

export function Offerings() {
  return (
    <section className="section section--tight" id="missions" aria-labelledby="missions-title">
      <h2 id="missions-title" className="section__title section__title--xs">
        Mission select
      </h2>
      <div className="mission-row">
        {missions.map((m) => (
          <article
            key={m.id}
            className={`mission-card panel${m.live ? "" : " mission-card--locked"}`}
          >
            <span className="mission-card__lv">LV.{m.level}</span>
            <h3 className="mission-card__name">{m.title}</h3>
            <p className="mission-card__line">{m.line}</p>
            {!m.live && <span className="mission-card__lock" aria-hidden>🔒</span>}
          </article>
        ))}
      </div>
      <style>{`
        .section__title--xs {
          font-size: 0.95rem;
          margin-bottom: 0.85rem;
          color: var(--accent-magenta);
          text-transform: uppercase;
          letter-spacing: 0.14em;
        }
        .mission-row {
          display: grid;
          gap: 0.65rem;
        }
        @media (min-width: 720px) {
          .mission-row {
            grid-template-columns: repeat(3, 1fr);
          }
        }
        .mission-card {
          padding: 0.85rem 1rem;
          min-height: 5.5rem;
          transition: transform 0.15s ease, box-shadow 0.2s ease;
        }
        .mission-card:not(.mission-card--locked):hover {
          transform: translateY(-2px);
          box-shadow: 0 0 28px rgba(62, 232, 200, 0.12);
        }
        .mission-card__lv {
          font-family: var(--font-mono);
          font-size: 0.62rem;
          color: var(--accent-magenta);
          letter-spacing: 0.12em;
        }
        .mission-card__name {
          font-size: 0.88rem;
          margin: 0.25rem 0 0.35rem;
        }
        .mission-card__line {
          margin: 0;
          font-size: 0.78rem;
          color: var(--text-muted);
          line-height: 1.35;
        }
        .mission-card--locked {
          opacity: 0.5;
          position: relative;
        }
        .mission-card__lock {
          position: absolute;
          top: 0.6rem;
          right: 0.65rem;
          font-size: 0.75rem;
        }
      `}</style>
    </section>
  );
}