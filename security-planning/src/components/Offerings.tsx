const missions = [
  {
    id: "plan",
    level: "01",
    title: "Security plan",
    badge: "live",
    badgeLabel: "Pilot open",
    body: "Inventory + recovery playbook. No passwords. No MFA harvesting.",
  },
  {
    id: "exposure",
    level: "02",
    title: "Exposure scan",
    badge: "live",
    badgeLabel: "Public intel",
    body: "Open-source review for your plan — not a score for landlords or HR.",
  },
  {
    id: "biz",
    level: "03",
    title: "Team campaigns",
    badge: "locked",
    badgeLabel: "Locked",
    muted: true,
    body: "Exec & small-team playbooks unlock after household pilots clear.",
  },
];

export function Offerings() {
  return (
    <section className="section" id="missions" aria-labelledby="missions-title">
      <h2 id="missions-title" className="section__title">
        Mission select
      </h2>
      <p className="section__lead section__lead--tight">
        Pick your run. Same rules: consent first, you hold the keys.
      </p>
      <div className="panel-grid panel-grid--3">
        {missions.map((m) => (
          <article
            key={m.id}
            className={`panel quest${m.muted ? " quest--locked" : ""}`}
          >
            <div className="quest__head">
              <span className="quest__level">LV.{m.level}</span>
              <span
                className={`badge${m.badge === "locked" ? " badge--locked" : " badge--live"}`}
              >
                {m.badgeLabel}
              </span>
            </div>
            <h3 className="quest__title">{m.title}</h3>
            <p className="quest__body">{m.body}</p>
          </article>
        ))}
      </div>
      <style>{`
        .section__lead--tight {
          margin-bottom: 1.25rem;
          font-size: 0.95rem;
        }
        .quest {
          padding-top: 1.35rem;
        }
        .quest__head {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.65rem;
        }
        .quest__level {
          font-family: var(--font-mono);
          font-size: 0.75rem;
          color: var(--accent-magenta);
          letter-spacing: 0.1em;
        }
        .quest__title {
          font-size: 1rem;
          margin: 0 0 0.4rem;
        }
        .quest__body {
          margin: 0;
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.5;
        }
        .quest--locked {
          opacity: 0.55;
        }
      `}</style>
    </section>
  );
}