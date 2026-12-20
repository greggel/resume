import { FormEvent, useState } from "react";
import { submitPilotApplication } from "../lib/pilotApi";

export function PilotForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">(
    "idle",
  );
  const [message, setMessage] = useState("");
  const [referenceId, setReferenceId] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("submitting");
    setMessage("");
    const fd = new FormData(e.currentTarget);
    const consent = fd.get("consent") === "on";
    const result = await submitPilotApplication({
      name: String(fd.get("name") ?? "").trim(),
      email: String(fd.get("email") ?? "").trim(),
      householdSize: String(fd.get("householdSize") ?? ""),
      prompted: String(fd.get("prompted") ?? "").trim(),
      consent,
    });
    if (!result.ok) {
      setStatus("error");
      setMessage(result.error);
      return;
    }
    setReferenceId(result.id);
    setStatus("done");
    if (result.mode === "demo") {
      setMessage(
        "Thanks — demo mode recorded your interest locally for preview. Production stores submissions for Greg's review.",
      );
    } else {
      setMessage(
        "Thank you. Greg will review your application and reply by email.",
      );
    }
    e.currentTarget.reset();
  }

  return (
    <section className="section" id="pilot" aria-labelledby="pilot-title">
      <p className="section__eyebrow">Limited pilot</p>
      <h2 id="pilot-title" className="section__title">
        Apply for a pilot spot
      </h2>
      <p className="section__lead">
        A small number of households will shape the deliverable. Tell us a little
        about your situation — no payment on this form.
      </p>
      <form className="pilot-form panel" onSubmit={onSubmit} noValidate>
        <div className="pilot-form__grid">
          <label className="field">
            <span>Full name</span>
            <input name="name" type="text" required autoComplete="name" />
          </label>
          <label className="field">
            <span>Email</span>
            <input name="email" type="email" required autoComplete="email" />
          </label>
          <label className="field">
            <span>Household size</span>
            <select name="householdSize" required defaultValue="">
              <option value="" disabled>
                Select…
              </option>
              <option value="1">Just me</option>
              <option value="2">2 people</option>
              <option value="3-4">3–4 people</option>
              <option value="5+">5 or more</option>
            </select>
          </label>
        </div>
        <label className="field field--full">
          <span>What prompted you to look into this now?</span>
          <textarea
            name="prompted"
            rows={4}
            required
            placeholder="Optional context helps us prioritize pilot fit — scams in the news, aging parents, recent account issues, etc."
          />
        </label>
        <label className="consent">
          <input name="consent" type="checkbox" required />
          <span>
            I understand this is a planning consultation pilot, not a background
            check, credit report, or investigative service. I consent to Greg
            Gelman storing my answers for pilot review and contacting me by email.
          </span>
        </label>
        <button
          type="submit"
          className="btn btn--primary"
          disabled={status === "submitting"}
        >
          {status === "submitting" ? "Submitting…" : "Submit application"}
        </button>
        {message && (
          <p
            className={`pilot-form__status pilot-form__status--${status}`}
            role="status"
          >
            {message}
            {referenceId && status === "done" ? ` Reference: ${referenceId}` : null}
          </p>
        )}
      </form>
      <style>{`
        .pilot-form__grid {
          display: grid;
          gap: 1rem;
        }
        @media (min-width: 640px) {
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
        .field--full {
          margin-top: 1rem;
        }
        .field span {
          color: var(--text-muted);
        }
        .field input,
        .field select,
        .field textarea {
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
          margin: 1.25rem 0;
          font-size: 0.85rem;
          color: var(--text-muted);
        }
        .consent input {
          margin-top: 0.25rem;
        }
        .pilot-form__status {
          margin-top: 1rem;
          font-size: 0.9rem;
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