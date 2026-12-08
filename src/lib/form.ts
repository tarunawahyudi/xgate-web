import { site } from "@/config/site";

export type Lead = {
  name: string;
  role: string;
  facility: string;
  city: string;
  whatsapp: string;
  simrs: string;
};

export type SubmitResult = { ok: true } | { ok: false; error: "network" | "rejected" };

/** "endpoint" bila formEndpoint diisi, selain itu fallback WhatsApp. */
export const formMode: "endpoint" | "whatsapp" = site.formEndpoint ? "endpoint" : "whatsapp";

/** Normalisasi nomor WA Indonesia → 62xxxxxxxxxx. Null jika tidak valid. */
export function normalizeWhatsapp(input: string): string | null {
  const digits = input.replace(/[^\d+]/g, "").replace(/^\+/, "");
  const local = digits.startsWith("62") ? digits.slice(2) : digits.startsWith("0") ? digits.slice(1) : digits;
  return /^8\d{7,11}$/.test(local) ? `62${local}` : null;
}

/*
 * Adapter penyedia form. Ganti penyedia cukup dengan mengubah site.formEndpoint
 * (dan formAccessKey untuk Web3Forms). Semua penyedia menerima JSON.
 */
type Adapter = { match: (url: string) => boolean; body: (lead: Lead) => Record<string, unknown> };

const subject = `Permintaan cek kepatuhan · ${site.productName}`;

const adapters: Adapter[] = [
  {
    match: (u) => u.includes("web3forms.com"),
    body: (lead) => ({ access_key: site.formAccessKey, subject, from_name: site.productName, ...lead }),
  },
  {
    match: (u) => u.includes("formspree.io"),
    body: (lead) => ({ _subject: subject, ...lead }),
  },
  { match: () => true, body: (lead) => ({ subject, ...lead }) },
];

export async function submitLead(lead: Lead): Promise<SubmitResult> {
  const url = site.formEndpoint;
  const adapter = adapters.find((a) => a.match(url))!;
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(adapter.body(lead)),
    });
    return res.ok ? { ok: true } : { ok: false, error: "rejected" };
  } catch {
    return { ok: false, error: "network" };
  }
}
