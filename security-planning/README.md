# Identity security planning — coming-soon preview

Household identity security planning preview (fictional sample data only).

## Primary URL: apex `greggelman.com`

| Host | Role |
|------|------|
| **`https://greggelman.com`** | **Primary** — Cloudflare Worker serves this SPA + `POST /api/pilot` on the same origin (after deploy). |
| **`/me`** | Redirect to **`https://resume.greggelman.com`** — keeps the live personal card / resume (tunnel `1a6ba5d9-…`) without deleting it. |
| `resume.greggelman.com` | Existing static personal card on homelab tunnel (unchanged). |

Greg asked for the **security planning page at apex**, not `plan.greggelman.com` as the main experience. Optional alias: add a Worker route for `plan.greggelman.com` → same script.

### Replacing tunnel apex

Today apex hits the resume Cloudflare tunnel (static Vite personal card). To go live on apex with this preview:

1. Deploy this Worker with routes on `greggelman.com` and `www` (see `wrangler.toml`).
2. In Cloudflare, ensure **Worker routes take precedence** over the tunnel public hostname for apex (remove or repoint the tunnel’s `greggelman.com` ingress so apex is Worker-only).
3. Personal card stays on **`resume.greggelman.com`** and via **`/me`** redirect.

### Static-only fallback (no Worker on apex yet)

Sync `dist/` to the tunnel static root (same host as today’s personal card) if you need a quick homelab swap:

```bash
cd security-planning
npm ci && npm run build
# copy dist/* to personal-card static root on CT105
```

- **Form:** use the **mailto** link on the page, or point `VITE_PILOT_API_URL=https://plan.greggelman.com` at a Worker deployed only on a subdomain for API.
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

## Production deploy (Worker on apex)

1. **KV:** Create namespace → set `id` / `preview_id` in `wrangler.toml`.
2. **Secrets:** `MAILGUN_API_KEY`, `MAILGUN_DOMAIN`, optional `NOTIFY_EMAIL`.
3. **Build + deploy:**
   ```bash
   npm ci
   npm run worker:deploy
   ```
4. **DNS / tunnel:** Point apex at Worker; keep personal card on `resume.greggelman.com`.
5. **Guardian:** Apex Worker + KV (PII) + Mailgun.

## Pilot form

- **Production (Worker):** `POST /api/pilot` on same host as the SPA.
- **Preview / static apex:** mailto `greggel@greggelman.com` or API on subdomain via `VITE_PILOT_API_URL`.

## Legal (keep in copy)

- Not licensed PI / not consumer reporting / not background check language.
- Exposure check: public sources, planning only — not employment/housing/credit.
- No outcome guarantee.

## Needs from Greg

- Confirm apex Worker + tunnel cutover with Guardian
- KV id + Mailgun secrets
- Optional: attorney review before wide marketing