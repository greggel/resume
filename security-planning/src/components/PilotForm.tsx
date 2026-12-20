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
        ? "Preview mode — use production host or email below for a real application."
        : "Thanks — Greg will reply by email.",
    );
    e.currentTarget.reset();
  }

  return (
    <section className="section" id="pilot" aria-labelledby="pilot-title">
      <h2 id="pilot-title" className="section__title">
        Pilot application
      </h2>
      <form className="pilot-form panel" onSubmit={onSubmit} noValidate>
        <div className="pilot-form__grid">
          <label className="field">
            <span>Name</span>
            <input name="name" type="text" required autoComplete="name" />
          </label>
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" required autoComplete="email" />
          </label>
        </div>
        <label className="consent">
          <input name="consent" type="checkbox" required />
          <span>
            Planning pilot only — not a background check or investigative service.
            I consent to contact for pilot review.
          </span>
        </label>
        <div className="pilot-form__actions">
          <button
            type="submit"
            className="btn btn--primary"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Sending…" : "Apply"}
          </button>
          <a className="pilot-form__mailto" href="mailto:greggel@greggelman.com?subject=Security%20planning%20pilot">
            Or email Greg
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
          font-size: 0.9rem;
        }
        .field span {
          color: var(--text-muted);
        }
        .field input {
          padding: 0.65rem 0.75rem;
          border-radius: 8px;
          border: 1px solid var(--border);
          background: var(--bg-deep);
          color: var(--text-primary);
          font: inherit;
        }
        .consent {
          display: grid;
          grid-template-columns: auto 1fr;
          gap: 0.65rem;
          align-items: start;
          margin: 1rem 0;
          font-size: 0.8rem;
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
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .pilot-form__status {
          margin-top: 0.75rem;
          font-size: 0.88rem;
        }
        .pilot-form__status--done {
          color: var(--accent-cool);
        }
        .pilot-form__status--error {
          color: #c98a8a;
        }
      `}</style>
    </section>
  );
}