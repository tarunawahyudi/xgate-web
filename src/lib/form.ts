import { site } from "@/config/site";

/** Aturan form konsultasi. Dipakai bersama oleh browser dan route /api/kontak. */
export const leadFields = ["name", "role", "facility", "city", "whatsapp", "simrs"] as const;
export type Field = (typeof leadFields)[number];
export type Lead = Record<Field, string>;

export const requiredFields: readonly Field[] = ["name", "role", "facility", "city", "whatsapp"];
export const MAX_FIELD_LENGTH = 120;

export type SubmitError = "invalid" | "captcha" | "network";
export type SubmitResult = { ok: true } | { ok: false; error: SubmitError };

/** Normalisasi nomor WA Indonesia → 62xxxxxxxxxx. Null jika tidak valid. */
export function normalizeWhatsapp(input: string): string | null {
  const digits = input.replace(/[^\d+]/g, "").replace(/^\+/, "");
  const local = digits.startsWith("62") ? digits.slice(2) : digits.startsWith("0") ? digits.slice(1) : digits;
  return /^8\d{7,11}$/.test(local) ? `62${local}` : null;
}

export function fieldProblem(name: Field, value: string): "required" | "whatsapp" | "tooLong" | null {
  if (requiredFields.includes(name) && !value.trim()) return "required";
  if (value.length > MAX_FIELD_LENGTH) return "tooLong";
  if (name === "whatsapp" && !normalizeWhatsapp(value)) return "whatsapp";
  return null;
}

export async function submitLead(lead: Lead, token: string): Promise<SubmitResult> {
  try {
    const res = await fetch(`${site.basePath}/api/kontak/`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...lead, token }),
    });
    if (res.ok) return { ok: true };
    const { error } = (await res.json()) as { error?: SubmitError };
    return { ok: false, error: error ?? "network" };
  } catch {
    return { ok: false, error: "network" };
  }
}
