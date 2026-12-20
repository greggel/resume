export interface Env {
  PILOT_SUBMISSIONS: KVNamespace;
  MAILGUN_API_KEY?: string;
  MAILGUN_DOMAIN?: string;
  NOTIFY_EMAIL?: string;
  ASSETS: Fetcher;
}

type PilotBody = {
  name?: string;
  email?: string;
  householdSize?: string;
  prompted?: string;
  consent?: boolean;
};

const MAX_NAME = 120;
const MAX_EMAIL = 254;
const MAX_PROMPTED = 2000;

const ALLOWED_ORIGINS = new Set([
  "https://plan.greggelman.com",
  "https://greggelman.com",
  "https://www.greggelman.com",
]);

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    if (url.pathname === "/me" || url.pathname === "/me/") {
      return Response.redirect("https://resume.greggelman.com/", 302);
    }

    if (url.pathname === "/api/pilot") {
      if (request.method === "OPTIONS") {
        return cors(new Response(null, { status: 204 }), request);
      }
      if (request.method === "POST") {
        const resp = await handlePilot(request, env);
        return cors(resp, request);
      }
    }

    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method not allowed", { status: 405 });
    }

    return env.ASSETS.fetch(request);
  },
};

async function handlePilot(request: Request, env: Env): Promise<Response> {
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) {
    return json({ ok: false, error: "Expected application/json" }, 415);
  }

  let body: PilotBody;
  try {
    body = (await request.json()) as PilotBody;
  } catch {
    return json({ ok: false, error: "Invalid JSON" }, 400);
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim().toLowerCase();
  const householdSize = (body.householdSize ?? "").trim();
  const prompted = (body.prompted ?? "").trim();
  const consent = body.consent === true;

  if (!name || name.length > MAX_NAME) {
    return json({ ok: false, error: "Please provide a valid name." }, 400);
  }
  if (!email || email.length > MAX_EMAIL || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: "Please provide a valid email." }, 400);
  }
  if (!householdSize) {
    return json({ ok: false, error: "Please select household size." }, 400);
  }
  if (prompted.length > MAX_PROMPTED) {
    return json({ ok: false, error: "Message too long." }, 400);
  }
  if (!consent) {
    return json({ ok: false, error: "Consent is required to apply." }, 400);
  }

  const id = `pilot-${crypto.randomUUID()}`;
  const record = {
    id,
    name,
    email,
    householdSize,
    prompted,
    consent,
    createdAt: new Date().toISOString(),
    ip: request.headers.get("cf-connecting-ip") ?? undefined,
    userAgent: request.headers.get("user-agent") ?? undefined,
  };

  await env.PILOT_SUBMISSIONS.put(id, JSON.stringify(record), {
    metadata: { email, createdAt: record.createdAt },
  });

  const notifyError = await notifyGreg(env, record);
  if (notifyError) {
    console.error("mailgun notify failed", notifyError);
  }

  return json({ ok: true, id });
}

async function notifyGreg(
  env: Env,
  record: {
    id: string;
    name: string;
    email: string;
    householdSize: string;
    prompted: string;
    createdAt: string;
  },
): Promise<string | null> {
  const apiKey = env.MAILGUN_API_KEY;
  const domain = env.MAILGUN_DOMAIN;
  const to = env.NOTIFY_EMAIL ?? "gelmangreg@gmail.com";
  if (!apiKey || !domain) {
    return "mailgun not configured";
  }

  const text = [
    `New security-planning pilot application`,
    `ID: ${record.id}`,
    `Name: ${record.name}`,
    `Email: ${record.email}`,
    `Household: ${record.householdSize}`,
    `Prompted: ${record.prompted}`,
    `At: ${record.createdAt}`,
  ].join("\n");

  const form = new FormData();
  form.append("from", `Security Planning <planning@${domain}>`);
  form.append("to", to);
  form.append("subject", `[Pilot] ${record.name}`);
  form.append("text", text);
  form.append("h:Reply-To", record.email);

  const resp = await fetch(`https://api.mailgun.net/v3/${domain}/messages`, {
    method: "POST",
    headers: { Authorization: `Basic ${btoa(`api:${apiKey}`)}` },
    body: form,
  });
  if (!resp.ok) {
    return `HTTP ${resp.status}`;
  }
  return null;
}

function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

function cors(response: Response, request: Request): Response {
  const origin = request.headers.get("Origin");
  if (!origin || !ALLOWED_ORIGINS.has(origin)) {
    return response;
  }
  const headers = new Headers(response.headers);
  headers.set("Access-Control-Allow-Origin", origin);
  headers.set("Vary", "Origin");
  headers.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  headers.set("Access-Control-Allow-Headers", "Content-Type");
  return new Response(response.body, { status: response.status, headers });
}