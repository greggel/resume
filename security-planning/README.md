# Identity security planning — coming-soon preview

Customer-facing preview for Greg Gelman’s **household identity security planning** service (financial-planner-style engagement). Fictional sample data only.

## URL choice: subdomain vs path

| Option | URL | Verdict |
|--------|-----|---------|
| **Subdomain (recommended)** | `https://plan.greggelman.com` | **Ship here.** Cloudflare Worker serves the SPA + `POST /api/pilot` on one hostname. Avoids tightening apex CSP (`greggelman.com` personal card sets `form-action 'none'`). New DNS CNAME + Worker route only — no change to resume tunnel static origin. |
| Path on apex | `https://greggelman.com/plan/` | Possible by copying `dist/` to the personal-card static host and pointing API at `plan.greggelman.com` (CORS enabled). Requires a link on the live Vite personal card (source not in this repo) and CSP updates if forms post to apex. |

**Live production today (Dec 2026):** `greggelman.com` and `resume.greggelman.com` hit Cloudflare tunnel `1a6ba5d9-…` (homelab). The apex serves a **static Vite “personal card”** (not the legacy Laravel `welcome.blade.php` in this repo). This preview is designed to deploy via **Workers** on `plan.greggelman.com`.

**Resume link:** Legacy Laravel resume in this repo includes a footer link to the preview. Update the **production personal card** SPA to link to `https://plan.greggelman.com` when you deploy.

## Stack

- **Frontend:** Vite + React (`src/`)
- **API + static host:** Cloudflare Worker (`worker/src/index.ts`, `wrangler.toml`)
- **Persistence:** Workers KV namespace `PILOT_SUBMISSIONS`
- **Notify:** Mailgun HTTP API (same pattern as historic `RegisterController` → `gelmangreg@gmail.com`)

## Local development

```bash
cd security-planning
npm install
npm run dev
```

Worker (separate terminal, after `npm run build`):

```bash
npx wrangler dev
```

## Production deploy (Greg)

1. **KV:** Create a KV namespace in Cloudflare → update `id` / `preview_id` in `wrangler.toml`.
2. **Secrets** (wrangler, never in git):
   - `MAILGUN_API_KEY`
   - `MAILGUN_DOMAIN` (sending domain Greg already uses for outbound, e.g. `greggelman.com`)
   - `NOTIFY_EMAIL` (optional; default `gelmangreg@gmail.com`)
3. **Build + deploy Worker:**
   ```bash
   cd security-planning
   npm ci
   npm run worker:deploy
   ```
4. **DNS:** CNAME `plan` → zone proxied (Worker route in `wrangler.toml` handles hostname).
5. **Personal card:** Add nav link “Security planning” → `https://plan.greggelman.com`.
6. **Guardian:** New public hostname + Mailgun send volume; forward deploy note to Guardian review.

### Path fallback (no Worker UI)

Sync `dist/` to the resume static root under `/plan/` on CT105 and keep API on `plan.greggelman.com`.

Build for path hosting:

```bash
VITE_BASE_PATH=/plan/ VITE_PILOT_API_URL=https://plan.greggelman.com npm run build
```

## Pilot form pipeline

1. Browser `POST /api/pilot` with JSON: name, email, householdSize, prompted, consent.
2. Worker validates, writes JSON blob to KV key `pilot-<uuid>`.
3. Worker sends plaintext notification email to Greg via Mailgun.
4. Greg lists KV in dashboard or a future admin script (not included in preview).

## Sample report

- In-page modal (React)
- Print/PDF: `public/sample-report.html` (fictional Chen family)

## Legal copy risks flagged (review before wide marketing)

| Risk | Notes |
|------|--------|
| **Texas unlicensed PI** | Offering “exposure checks” or “monitoring” can resemble PI activity if marketed as locating persons, surveilling subjects, or serving process. Copy stresses **consented planning**, **no covert work**, **no PI license claimed**. |
| **FCRA / consumer reports** | Public-source exposure check must **not** be used for employment, housing, credit, or insurance decisions. Explicit disclaimers included; do not sell “background check” language. |
| **Data broker / credit adjacent** | Listing removals or breach data can trigger state privacy/FCRA questions if outputs are used as eligibility inputs. Keep deliverables as **planning documents** with client actions. |
| **Implied guarantee** | “Before something goes wrong” is marketing; trust section states **no outcome guarantee**. |

## Needs from Greg

- Confirm **plan.greggelman.com** DNS + Guardian OK for new public hostname
- Create KV namespace + paste id into `wrangler.toml`
- Set Mailgun wrangler secrets (VW Homelab Mailgun key — do not commit)
- Link from live personal card SPA
- Optional: attorney review of pilot engagement letter (not in this PR)