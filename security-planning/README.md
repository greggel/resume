# COVER — identity security planning preview

Household identity security planning preview (fictional sample data only).

**Product docs:** [household-security-pillars.md](docs/household-security-pillars.md) · [free-exposure-teaser-spec.md](docs/free-exposure-teaser-spec.md) (canonical long-form in homelab Project store `docs/cover/`).

## Primary URL: `cover.greggelman.com`

| Host | Role |
|------|------|
| **`https://cover.greggelman.com`** | **Primary** — Cloudflare Worker serves this SPA + `POST /api/pilot` on the same origin (after deploy). |
| `resume.greggelman.com` | Existing static personal card on homelab tunnel (unchanged). |
| `greggelman.com` (apex) | **Not** used for COVER — leave on existing tunnel / personal card. |

Optional alias: add a Worker route for `plan.greggelman.com` → same script (see commented route in `wrangler.toml`).

### Going live on `cover.greggelman.com`

1. Deploy this Worker with the `cover.greggelman.com/*` route (see `wrangler.toml`).
2. In Cloudflare DNS, add `cover` (proxied) to the zone; no tunnel cutover on apex required.
3. Personal card stays on **`resume.greggelman.com`**.

### Static-only fallback (no Worker yet)

Sync `dist/` to a static host if you need a quick homelab swap:

```bash
cd security-planning
npm ci && npm run build
# copy dist/* to your static root
```

- **Form:** use the **mailto** link on the page, or set `VITE_PILOT_API_URL=https://cover.greggelman.com` when the SPA is hosted elsewhere but the API is on cover.
- Grok Build **publish-app** preview uses **demo form mode** (no Worker) — no DNS/wrangler required to review design.

## Preview on Grok Build (Greg — no DNS)

```bash
cd security-planning && npm ci && npm run build
```

Then `publish-app` on this folder (after commit/push). Open the app from the **Publish** pill in chat; pick **public** or **team** when confirming. Form submits in demo mode; mailto works.

## Stack

- Vite + React (`src/`)
- Cloudflare Worker (`worker/src/index.ts`) — static assets + pilot API
- KV `PILOT_SUBMISSIONS`, Mailgun notify (wrangler secrets)

## Local development

```bash
cd security-planning
npm install
npm run dev
```

Worker (after `npm run build`):

```bash
npx wrangler dev
```

## Production deploy (Worker on cover)

1. **KV:** Create namespace → set `id` / `preview_id` in `wrangler.toml`.
2. **Secrets:** `MAILGUN_API_KEY`, `MAILGUN_DOMAIN`, optional `NOTIFY_EMAIL`.
3. **Build + deploy:**
   ```bash
   npm ci
   npm run worker:deploy
   ```
4. **DNS:** Proxied `cover` record → Worker route active.
5. **Guardian:** cover Worker + KV (PII) + Mailgun.

## Pilot form

- **Production (Worker):** `POST /api/pilot` on same host as the SPA (`cover.greggelman.com`).
- **Preview / static host:** mailto `greggel@greggelman.com` or `VITE_PILOT_API_URL` pointing at cover.

## Legal (keep in copy)

- Not licensed PI / not consumer reporting / not background check language.
- Exposure check: public sources, planning only — not employment/housing/credit.
- No outcome guarantee.

## Needs from Greg

- Confirm cover Worker deploy with Guardian
- KV id + Mailgun secrets
- Optional: attorney review before wide marketing