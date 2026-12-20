import { FormEvent, useState } from "react";
import { submitPilotApplication } from "../lib/pilotApi";

export function PilotForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">(
    "idle",
  );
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
      householdSize: String(fd.get("householdSize") ?? "unknown"),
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
        ? "Preview mode — form logged locally. Use email fallback on production host."
        : "Queued — check your inbox for a reply.",
    );
    e.currentTarget.reset();
  }

  return (
    <section className="section" id="pilot" aria-labelledby="pilot-title">
      <p className="section__eyebrow">Limited slots</p>
      <h2 id="pilot-title" className="section__title">
        Join the pilot
      </h2>
      <p className="section__lead section__lead--tight">
        Tell us who you are. We&apos;ll ping you if a spot opens.
      </p>
      <form className="pilot-form panel" onSubmit={onSubmit} noValidate>
        <div className="pilot-form__grid">
          <label className="field">
            <span>Callsign (name)</span>
            <input name="name" type="text" required autoComplete="name" />
          </label>
          <label className="field">
            <span>Comms (email)</span>
            <input name="email" type="email" required autoComplete="email" />
          </label>
        </div>
        <label className="consent">
          <input name="consent" type="checkbox" required />
          <span>
            I understand this is a planning pilot, not legal advice or a consumer report. OK to contact me about the pilot.
          </span>
        </label>
        <div className="pilot-form__actions">
          <button
            type="submit"
            className="btn btn--primary"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Transmitting…" : "Apply for pilot spot"}
          </button>
          <a
            className="pilot-form__mailto"
            href="mailto:greggel@greggelman.com?subject=COVER%20pilot%20application"
          >
            Email instead
          </a>
        </div>
        {message && (
          <p
            className={`pilot-form__status pilot-form__status--${status}`}
            role="status"
          >
            {message}
          </p>
        )}
      </form>
      <style>{`
        .pilot-form__grid {
          display: grid;
          gap: 1rem;
        }
        @media (min-width: 480px) {
          .pilot-form__grid {
            grid-template-columns: 1fr 1fr;
          }
        }
        .field {
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
          font-size: 0.85rem;
        }
        .field span {
          font-family: var(--font-mono);
          font-size: 0.72rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
          color: var(--text-dim);
        }
        .field input {
          padding: 0.65rem 0.75rem;
          border-radius: 6px;
          border: 1px solid var(--border);
          background: var(--bg-deep);
          color: var(--text-primary);
          font: inherit;
        }
        .field input:focus {
          border-color: var(--border-glow);
        }
        .consent {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 0.65rem;
          align-items: start;
          margin: 1rem 0;
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        .consent input {
          margin-top: 0.2rem;
        }
        .pilot-form__actions {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 1rem;
        }
        .pilot-form__mailto {
          font-size: 0.8rem;
          font-family: var(--font-mono);
          color: var(--text-dim);
        }
        .pilot-form__status {
          margin-top: 0.75rem;
          font-size: 0.85rem;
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