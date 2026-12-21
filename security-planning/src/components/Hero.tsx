import { DemoDossier } from "./DemoDossier";

export function Hero() {
  return (
    <section className="section hero" aria-labelledby="hero-title">
      <h1 id="hero-title" className="hero__title glitch-text" data-text="Run your household like a tight ship.">
        Run your household like a <span className="hero__accent">tight ship.</span>
      </h1>
      <p className="hero__sub">Identity security plan · like a nest egg, but for accounts &amp; recovery.</p>
      <a href="#pilot" className="btn btn--primary hero__cta">
        Roll pilot
      </a>
      <DemoDossier />
      <style>{`
        .hero {
          padding-top: 2.5rem;
          padding-bottom: 1.25rem;
        }
        .hero__title {
          font-size: clamp(1.65rem, 5vw, 2.35rem);
          max-width: 20ch;
          margin: 0 0 0.65rem;
          line-height: 1.12;
        }
        .hero__accent {
          color: var(--accent-cyan);
          text-shadow: 0 0 24px rgba(62, 232, 200, 0.45);
        }
        .hero__sub {
          margin: 0 0 1.35rem;
          font-family: var(--font-mono);
          font-size: 0.78rem;
          letter-spacing: 0.06em;
          color: var(--text-muted);
          max-width: 32ch;
        }
        .hero__cta {
          animation: neon-pulse 2.4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}