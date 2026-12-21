import { FormEvent, useState } from "react";
import { submitPilotApplication } from "../lib/pilotApi";

export function PilotForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");
    const fd = new FormData(e.currentTarget);
    const consent = fd.get("consent") === "on";
    const result = await submitPilotApplication({
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      householdSize: "unknown",
      prompted: "",
      consent,
    });
    if (!result.ok) {
      setStatus("error");
      setMessage(result.error);
      return;
    }
    setStatus("done");
    setMessage(
      result.mode === "demo"
        ? "Preview mode — logged locally only."
        : "Queued — check your inbox.",
    );
    e.currentTarget.reset();
  }

  return (
    <section className="section section--tight" id="pilot" aria-labelledby="pilot-title">
      <h2 id="pilot-title" className="section__title section__title--xs">
        Pilot queue
      </h2>
      <form className="pilot-form panel" onSubmit={onSubmit} noValidate>
        <PilotFields />
        <label className="consent">
          <input name="consent" type="checkbox" required />
          <span>Planning pilot only — not legal advice. OK to contact me.</span>
        </label>
        <button type="submit" className="btn btn--primary" disabled={status === "submitting"}>
          {status === "submitting" ? "Transmitting…" : "Request slot"}
        </button>
        {message && (
          <p className={`pilot-form__status pilot-form__status--${status}`} role="status">
            {message}
          </p>
        )}
      </form>
      <style>{`
        .pilot-form__grid {
          display: grid;
          gap: 0.75rem;
          margin-bottom: 0.85rem;
        }
        @media (min-width: 480px) {
          .pilot-form__grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        .field {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
          font-size: 0.82rem;
        }
        .field span {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          text-transform: uppercase;
          letter-spacing: 0.08em;
          color: var(--text-dim);
        }
        .field input {
          padding: 0.55rem 0.7rem;
          border-radius: 6px;
          border: 1px solid var(--border);
          background: var(--bg-deep);
          color: var(--text-primary);
          font: inherit;
        }
        .field input::placeholder {
          color: var(--text-dim);
        }
        .consent {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 0.55rem;
          align-items: start;
          margin: 0 0 1rem;
          font-size: 0.72rem;
          color: var(--text-muted);
        }
        .pilot-form__status {
          margin-top: 0.65rem;
          font-size: 0.8rem;
          font-family: var(--font-mono);
        }
        .pilot-form__status--done {
          color: var(--accent-cyan);
        }
        .pilot-form__status--error {
          color: var(--accent-magenta);
        }
      `}</style>
    </section>
  );
}

function PilotFields() {
  return (
    <div className="pilot-form__grid">
      <label className="field">
        <span>Callsign</span>
        <input name="name" type="text" required autoComplete="name" placeholder="Household lead" />
      </label>
      <label className="field">
        <span>Comms</span>
        <input name="email" type="email" required autoComplete="email" placeholder="you@domain.tld" />
      </label>
    </div>
  );
}