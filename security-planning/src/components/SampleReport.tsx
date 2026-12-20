import { useState } from "react";

export function SampleReport() {
  const [open, setOpen] = useState(false);
  const printUrl = `${import.meta.env.BASE_URL}sample-report.html`;

  return (
    <section
      className="section"
      id="sample-report"
      aria-labelledby="sample-title"
    >
      <p className="section__eyebrow">Deliverable sample</p>
      <h2 id="sample-title" className="section__title">
        Redacted household security plan (fictional)
      </h2>
      <p className="section__lead">
        The pilot produces a structured document your family can actually use —
        not a generic checklist PDF.
      </p>
      <div className="sample-actions">
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => setOpen(true)}
        >
          View in page
        </button>
        <a
          href={printUrl}
          className="btn btn--secondary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Print / save as PDF
        </a>
      </div>

      {open && (
        <div
          className="report-modal"
          role="dialog"
          aria-modal="true"
          aria-labelledby="report-dialog-title"
        >
          <div className="report-modal__backdrop" onClick={() => setOpen(false)} />
          <article className="report-modal__panel">
            <header className="report-modal__header">
              <h3 id="report-dialog-title">The Chen Family — Security Plan (fictional)</h3>
              <button
                type="button"
                className="report-modal__close"
                onClick={() => setOpen(false)}
                aria-label="Close sample report"
              >
                ×
              </button>
            </header>
            <div className="report-modal__body">
              <ReportBody />
            </div>
          </article>
        </div>
      )}
      <style>{`
        .sample-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 0.75rem;
          margin-bottom: 1rem;
        }
        .report-modal {
          position: fixed;
          inset: 0;
          z-index: 200;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1rem;
        }
        .report-modal__backdrop {
          position: absolute;
          inset: 0;
          background: rgba(0, 0, 0, 0.72);
        }
        .report-modal__panel {
          position: relative;
          max-width: 42rem;
          max-height: 85vh;
          overflow: auto;
          background: #f7f5f0;
          color: #1a1a1a;
          border-radius: var(--radius);
          box-shadow: 0 24px 80px rgba(0, 0, 0, 0.45);
        }
        .report-modal__header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
          padding: 1.25rem 1.5rem;
          border-bottom: 1px solid #ddd;
          position: sticky;
          top: 0;
          background: #f7f5f0;
        }
        .report-modal__header h3 {
          margin: 0;
          font-size: 1.15rem;
        }
        .report-modal__close {
          border: none;
          background: transparent;
          font-size: 1.5rem;
          line-height: 1;
          color: #666;
        }
        .report-modal__body {
          padding: 1.25rem 1.5rem 2rem;
          font-size: 0.92rem;
          line-height: 1.55;
        }
      `}</style>
    </section>
  );
}

function ReportBody() {
  return (
    <>
      <p className="report-meta">
        <strong>Prepared for:</strong> Alex &amp; Jordan Chen · <strong>Date:</strong>{" "}
        November 2026 (sample) · <strong>Classification:</strong> Confidential /
        household use only
      </p>
      <h4>1. Exposure inventory (summary)</h4>
      <table className="report-table">
        <thead>
          <tr>
            <th>Asset</th>
            <th>Owner</th>
            <th>Recovery status</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Joint checking (Institution ████)</td>
            <td>Both</td>
            <td>✓ Callback phrase set</td>
          </tr>
          <tr>
            <td>Teen gaming account (platform ████)</td>
            <td>M. Chen (16)</td>
            <td>⚠ Parent recovery missing</td>
          </tr>
          <tr>
            <td>Parent mobile (carrier ████)</td>
            <td>Jordan</td>
            <td>✓ Port-out PIN enabled</td>
          </tr>
        </tbody>
      </table>
      <h4>2. Public-source findings (planning notes)</h4>
      <ul>
        <li>
          Property record aggregator listed prior address — discussed opt-out with
          county site (client action item).
        </li>
        <li>
          Professional bio repeats maiden name — aligned with social visibility
          preference.
        </li>
        <li>
          No employment or tenant screening performed; findings are not consumer
          reports.
        </li>
      </ul>
      <h4>3. Hardening checklist</h4>
      <ul className="checklist">
        <li>Enable port-out PIN on all mobile lines — <em>done</em></li>
        <li>Move password manager emergency kit to fire-safe + trusted contact</li>
        <li>Register for IRS IP PIN (Alex) — appointment on calendar</li>
      </ul>
      <h4>4. Family playbook — voice scam code word</h4>
      <p>
        <strong>Family code phrase:</strong> &ldquo;<span className="redact">silver map</span>&rdquo;
        — if anyone calls claiming an emergency, verify with this phrase before
        wiring money or sharing codes. Rotate annually at review.
      </p>
      <h4>5. Incident card (wallet strip)</h4>
      <div className="incident-card">
        <p>
          <strong>If fraud suspected:</strong> 1) Call bank main line (not callback
          # from message) 2) Freeze credit at three bureaus 3) Document timeline 4)
          Contact Greg&apos;s planning line within 24h for playbook step 2
        </p>
      </div>
      <style>{`
        .report-meta {
          font-size: 0.85rem;
          color: #444;
        }
        h4 {
          margin: 1.25rem 0 0.5rem;
          font-family: var(--font-serif);
        }
        .report-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.85rem;
        }
        .report-table th,
        .report-table td {
          border: 1px solid #ccc;
          padding: 0.4rem 0.5rem;
          text-align: left;
        }
        .checklist {
          padding-left: 1.2rem;
        }
        .redact {
          background: #333;
          color: #333;
          padding: 0 0.35rem;
          border-radius: 2px;
        }
        .incident-card {
          border: 2px solid #1a1a1a;
          padding: 0.75rem;
          margin-top: 0.5rem;
          font-size: 0.85rem;
        }
      `}</style>
    </>
  );
}