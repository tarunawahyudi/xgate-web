import { site } from "@/config/site";
import { fieldProblem, leadFields, normalizeWhatsapp, type Lead, type SubmitError } from "@/lib/form";

const MAX_BODY_LENGTH = 8_000;
const UPSTREAM_TIMEOUT_MS = 8_000;

function fail(error: SubmitError, status: number) {
  return Response.json({ ok: false, error }, { status });
}

function readEnv() {
  const env = {
    RESEND_API_KEY: process.env.RESEND_API_KEY,
    CONTACT_FROM_EMAIL: process.env.CONTACT_FROM_EMAIL,
    CONTACT_TO_EMAIL: process.env.CONTACT_TO_EMAIL,
    TURNSTILE_SECRET_KEY: process.env.TURNSTILE_SECRET_KEY,
  };
  const missing = Object.entries(env).flatMap(([k, v]) => (v ? [] : [k]));
  if (missing.length) {
    console.error(`[kontak] Environment variable belum diisi: ${missing.join(", ")}`);
    return null;
  }
  return env as Record<keyof typeof env, string>;
}

function parseBody(raw: string): { lead: Lead; token: string } | null {
  try {
    const body: unknown = JSON.parse(raw);
    if (typeof body !== "object" || body === null) return null;
    const input = body as Record<string, unknown>;
    // Karakter kontrol diganti spasi: isian satu baris tidak boleh menyisipkan baris ke email.
    const text = (k: string) => (typeof input[k] === "string" ? input[k].replace(/\p{Cc}+/gu, " ").trim() : "");
    const lead = Object.fromEntries(leadFields.map((k) => [k, text(k)])) as Lead;
    return { lead, token: text("token") };
  } catch {
    return null;
  }
}

async function verifyTurnstile(secret: string, token: string): Promise<boolean> {
  const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    body: new URLSearchParams({ secret, response: token }),
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });
  const result = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
  if (!result.success) console.warn("[kontak] Turnstile menolak:", result["error-codes"]);
  return result.success === true;
}

function emailText(lead: Lead): string {
  return [
    `Permintaan konsultasi baru dari situs ${site.productName}.`,
    "",
    `Nama: ${lead.name}`,
    `Jabatan: ${lead.role}`,
    `RS/Klinik: ${lead.facility}`,
    `Kota: ${lead.city}`,
    `WhatsApp: +${lead.whatsapp}`,
    `SIMRS: ${lead.simrs || "tidak diisi"}`,
    "",
    `Balas lewat WhatsApp: https://wa.me/${lead.whatsapp}`,
  ].join("\n");
}

export async function POST(request: Request) {
  const raw = await request.text();
  const parsed = raw.length <= MAX_BODY_LENGTH ? parseBody(raw) : null;
  if (!parsed || leadFields.some((k) => fieldProblem(k, parsed.lead[k]))) return fail("invalid", 400);
  if (!parsed.token) return fail("captcha", 403);

  const env = readEnv();
  if (!env) return fail("network", 503);

  const lead = { ...parsed.lead, whatsapp: normalizeWhatsapp(parsed.lead.whatsapp)! };
  try {
    if (!(await verifyTurnstile(env.TURNSTILE_SECRET_KEY, parsed.token))) return fail("captcha", 403);

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
        "User-Agent": "xgate-web",
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM_EMAIL,
        to: env.CONTACT_TO_EMAIL.split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        subject: `Permintaan konsultasi: ${lead.facility}, ${lead.city}`,
        text: emailText(lead),
      }),
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
    if (!res.ok) {
      console.error(`[kontak] Resend menolak (${res.status}):`, await res.text());
      return fail("network", 502);
    }
    return Response.json({ ok: true });
  } catch (e) {
    console.error("[kontak] Gagal menghubungi layanan:", e);
    return fail("network", 502);
  }
}
