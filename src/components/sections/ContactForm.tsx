"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { WhatsAppIcon } from "@/components/brand/WhatsAppIcon";
import { contact } from "@/content/landing";
import { events, track } from "@/lib/analytics";
import { formMode, normalizeWhatsapp, submitLead, type Lead } from "@/lib/form";
import { whatsappUrl } from "@/lib/links";

const f = contact.form;

function AlertIcon({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 16 16" className={className} fill="none" aria-hidden="true">
      <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.6" />
      <path d="M8 4.8v3.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="8" cy="11" r="1" fill="currentColor" />
    </svg>
  );
}

function Spinner() {
  return (
    <svg viewBox="0 0 24 24" className="size-5 animate-spin" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.5" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
type Field = keyof Lead;
const order: Field[] = ["name", "role", "facility", "city", "whatsapp", "simrs"];
const required: Field[] = ["name", "role", "facility", "city", "whatsapp"];
const MIN_FILL_MS = 2500;

function validate(name: Field, value: string): string {
  if (required.includes(name) && !value.trim()) return f.errors.required;
  if (name === "whatsapp" && value.trim() && !normalizeWhatsapp(value)) return f.errors.whatsapp;
  return "";
}

/**
 * Form konsultasi. Validasi inline berbahasa Indonesia, honeypot + batas waktu
 * minimal pengisian (tanpa reCAPTCHA). Tanpa endpoint: membuka WhatsApp berisi isian.
 */
export function ContactForm() {
  const router = useRouter();
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function onBlur(e: React.FocusEvent<HTMLInputElement>) {
    const name = e.target.name as Field;
    if (!order.includes(name)) return;
    const err = validate(name, e.target.value);
    setErrors((prev) => ({ ...prev, [name]: err || undefined }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (String(data.get("company_website") ?? "")) return; // honeypot: bot, abaikan diam-diam

    const lead = Object.fromEntries(order.map((k) => [k, String(data.get(k) ?? "").trim()])) as Lead;
    const nextErrors: Partial<Record<Field, string>> = {};
    for (const k of order) {
      const err = validate(k, lead[k]);
      if (err) nextErrors[k] = err;
    }
    setErrors(nextErrors);
    const firstInvalid = order.find((k) => nextErrors[k]);
    if (firstInvalid) {
      setStatus("error");
      setMessage(f.errors.summary);
      formRef.current?.querySelector<HTMLInputElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }
    if (Date.now() - startedAt.current < MIN_FILL_MS) {
      setStatus("error");
      setMessage(f.errors.tooFast);
      return;
    }

    lead.whatsapp = normalizeWhatsapp(lead.whatsapp) ?? lead.whatsapp;

    if (formMode === "whatsapp") {
      window.open(whatsappUrl(contact.waMessage(lead)), "_blank", "noopener");
      track(events.form, { via: "whatsapp" });
      router.push("/terima-kasih/");
      return;
    }

    setStatus("submitting");
    setMessage("");
    const res = await submitLead(lead);
    if (res.ok) {
      track(events.form, { via: "endpoint" });
      router.push("/terima-kasih/");
    } else {
      setStatus("error");
      setMessage(f.errors.network);
    }
  }

  const submitting = status === "submitting";

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-describedby="form-status" className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {order.map((name) => {
          const field = f.fields[name];
          const isRequired = required.includes(name);
          const err = errors[name];
          const id = `lead-${name}`;
          return (
            <div key={name} className={name === "facility" || name === "simrs" ? "sm:col-span-2" : ""}>
              <label
                htmlFor={id}
                className="flex items-baseline justify-between gap-2 text-[0.9375rem] font-semibold text-ink"
              >
                {field.label}
                <span className="text-[0.75rem] font-medium text-ink-soft">{isRequired ? f.required : f.optional}</span>
              </label>
              <input
                id={id}
                name={name}
                type={name === "whatsapp" ? "tel" : "text"}
                inputMode={name === "whatsapp" ? "tel" : undefined}
                autoComplete={field.autoComplete}
                placeholder={field.placeholder}
                required={isRequired}
                aria-required={isRequired}
                aria-invalid={err ? true : undefined}
                aria-describedby={err ? `${id}-error` : undefined}
                onBlur={onBlur}
                className={`mt-1.5 block min-h-12 w-full rounded-[12px] border bg-white px-3.5 text-base text-ink transition outline-none placeholder:text-ink-soft/60 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/25 ${
                  err ? "border-[#DC2626]" : "border-line-strong hover:border-brand-600/60"
                }`}
              />
              {err && (
                <p
                  id={`${id}-error`}
                  className="mt-1.5 flex items-center gap-1.5 text-[0.8125rem] font-medium text-[#B91C1C]"
                >
                  <AlertIcon className="size-3.5 shrink-0" />
                  {err}
                </p>
              )}
            </div>
          );
        })}
      </div>

      {/* Honeypot: disembunyikan dari manusia, diisi bot. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor="company_website">Website perusahaan</label>
        <input id="company_website" name="company_website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div id="form-status" aria-live="polite" role="status">
        {status === "error" && message && (
          <p className="flex items-start gap-2 rounded-[12px] bg-[#FEE2E2] px-3.5 py-3 text-[0.875rem] font-medium text-[#7F1D1D]">
            <AlertIcon className="mt-0.5 size-4 shrink-0" />
            {message}
          </p>
        )}
      </div>

      <button
        type="submit"
        disabled={submitting}
        data-cta="form-submit"
        className="inline-flex min-h-13 items-center justify-center gap-2 rounded-full bg-brand-700 px-6 text-base font-bold text-white shadow-btn transition hover:bg-brand-800 active:scale-[0.98] disabled:bg-brand-700/70"
      >
        {submitting ? <Spinner /> : formMode === "whatsapp" && <WhatsAppIcon className="size-5" />}
        {submitting ? f.submitting : f.submit}
      </button>

      <div className="text-[0.8125rem] leading-relaxed text-ink-soft">
        <p className="font-semibold text-ink">{f.note}</p>
        {formMode === "whatsapp" && <p>{f.waFallbackNote}</p>}
        <p>
          {f.privacyLead}{" "}
          <Link href="/kebijakan-privasi/" className="font-semibold text-brand-700 underline underline-offset-2">
            {f.privacyLink}
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
