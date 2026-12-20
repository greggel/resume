import { useState } from "react";

export function SampleReport() {
  const [open, setOpen] = useState(false);
  const printUrl = `${import.meta.env.BASE_URL}sample-report.html`;

  return (
    <section
      className="section section--tight"
      id="sample-report"
      aria-labelledby="sample-title"
    >
      <h2 id="sample-title" className="section__title">
        Sample loot (fictional)
      </h2>
      <div className="sample-actions">
        <button
          type="button"
          className="btn btn--primary"
          onClick={() => setOpen(true)}
        >
          Open in HUD
        </button>
        <a
          href={printUrl}
          className="btn btn--secondary"
          target="_blank"
          rel="noopener noreferrer"
        >
          Export PDF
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
              <h3 id="report-dialog-title">Chen household — plan excerpt (fictional)</h3>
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
          margin-bottom: 0.5rem;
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
          background: rgba(0, 0, 0, 0.82);
        }
        .report-modal__panel {
          position: relative;
          max-width: 42rem;
          max-height: 85vh;
          overflow: auto;
          background: #0e1218;
          color: #e4eef8;
          border: 1px solid var(--border-glow);
          border-radius: var(--radius);
          box-shadow: 0 0 60px rgba(62, 232, 200, 0.12);
        }
        .report-modal__header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;
          padding: 1.15rem 1.35rem;
          border-bottom: 1px solid var(--border);
          position: sticky;
          top: 0;
          background: #0e1218;
        }
        .report-modal__header h3 {
          margin: 0;
          font-size: 1rem;
        }
        .report-modal__close {
          border: none;
          background: transparent;
          font-size: 1.5rem;
          line-height: 1;
          color: var(--text-muted);
        }
        .report-modal__body {
          padding: 1.15rem 1.35rem 2rem;
          font-size: 0.88rem;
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
        <strong>Household:</strong> Alex &amp; Jordan Chen · <strong>Stamp:</strong> Nov 2026
        (demo) · <strong>Clearance:</strong> household eyes only
      </p>
      <h4>1. Asset map (abridged)</h4>
      <table className="report-table">
        <thead>
          <tr>
            <th>Asset</th>
            <th>Owner</th>
            <th>Status</th>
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
      <h4>2. Public-surface notes</h4>
      <ul>
        <li>Aggregator showed old address — opt-out filed (client action).</li>
        <li>Pro bio still lists maiden name — visibility choice documented.</li>
        <li>Not for employment, housing, or credit use.</li>
      </ul>
      <h4>3. Checklist</h4>
      <ul className="checklist">
        <li>Port-out PIN on all lines — done</li>
        <li>PM emergency kit → fire-safe + trusted contact</li>
        <li>IRS IP PIN (Alex) — on calendar</li>
      </ul>
      <h4>4. Voice-scam code phrase</h4>
      <p>
        Family phrase: &ldquo;<span className="redact">silver map</span>&rdquo; — verify on
        any &ldquo;emergency&rdquo; call before moving money. Rotate at annual review.
      </p>
      <h4>5. Incident strip</h4>
      <div className="incident-card">
        <p>
          Fraud ping? Bank main line (not callback #) → freeze credit → log timeline → run
          playbook step 2 within 24h.
        </p>
      </div>
      <style>{`
        .report-meta {
          font-size: 0.8rem;
          color: var(--text-muted);
        }
        h4 {
          margin: 1.15rem 0 0.45rem;
          font-family: var(--font-mono);
          font-size: 0.85rem;
          color: var(--accent-cyan);
        }
        .report-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.82rem;
        }
        .report-table th,
        .report-table td {
          border: 1px solid var(--border);
          padding: 0.35rem 0.5rem;
          text-align: left;
        }
        .checklist {
          padding-left: 1.2rem;
        }
        .redact {
          background: var(--text-dim);
          color: var(--text-dim);
          padding: 0 0.35rem;
          border-radius: 2px;
        }
        .incident-card {
          border: 1px solid var(--accent-amber);
          padding: 0.65rem;
          margin-top: 0.5rem;
          font-size: 0.82rem;
        }
      `}</style>
    </>
  );
}