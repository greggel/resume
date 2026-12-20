export type PilotPayload = {
  name: string;
  email: string;
  householdSize: string;
  prompted: string;
  consent: boolean;
};

export type PilotResult =
  | { ok: true; id: string; mode: "live" | "demo" }
  | { ok: false; error: string };

function apiBase(): string | null {
  const env = import.meta.env.VITE_PILOT_API_URL;
  if (env === "demo") return null;
  if (typeof env === "string" && env.length > 0) return env.replace(/\/$/, "");
  if (typeof window !== "undefined") {
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1") {
      return "http://127.0.0.1:8787";
    }
    if (
      host === "greggelman.com" ||
      host === "www.greggelman.com" ||
      host === "plan.greggelman.com"
    ) {
      return window.location.origin;
    }
  }
  return null;
}

export async function submitPilotApplication(
  payload: PilotPayload,
): Promise<PilotResult> {
  const base = apiBase();
  if (!base) {
    return {
      ok: true,
      id: `demo-${Date.now()}`,
      mode: "demo",
    };
  }
  try {
    const res = await fetch(`${base}/api/pilot`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify(payload),
    });
    const data = (await res.json()) as {
      ok?: boolean;
      id?: string;
      error?: string;
    };
    if (!res.ok || !data.ok) {
      return {
        ok: false,
        error: data.error ?? "Submission failed. Try the email link below.",
      };
    }
    return { ok: true, id: data.id ?? "unknown", mode: "live" };
  } catch {
    return {
      ok: false,
      error: "Network error. Use the email link below.",
    };
  }
}