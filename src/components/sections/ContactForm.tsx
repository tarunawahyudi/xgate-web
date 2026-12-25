"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Turnstile } from "@/components/ui/Turnstile";
import { contact } from "@/content/landing";
import { events, track } from "@/lib/analytics";
import {
  MAX_FIELD_LENGTH,
  fieldProblem,
  leadFields,
  requiredFields,
  submitLead,
  type Field,
  type Lead,
} from "@/lib/form";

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
const MIN_FILL_MS = 2500;
const controlCls =
  "block min-h-12 w-full rounded-[12px] border bg-white px-3.5 text-base text-ink transition outline-none focus:border-brand-600 focus:ring-2 focus:ring-brand-600/25";
const siteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ?? "";

function validate(name: Field, value: string): string {
  const problem = fieldProblem(name, value);
  return problem ? f.errors[problem] : "";
}

/**
 * Form konsultasi. Isian dikirim ke /api/kontak, yang memeriksa Turnstile lalu mengirim email lewat Resend.
 * Lapisan anti-spam lain: honeypot dan batas waktu minimal pengisian.
 */
export function ContactForm() {
  const router = useRouter();
  const startedAt = useRef(0);
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "error">("idle");
  const [message, setMessage] = useState("");
  const [token, setToken] = useState("");
  const [captchaFailed, setCaptchaFailed] = useState(!siteKey);
  const [captchaAttempt, setCaptchaAttempt] = useState(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  function onBlur(e: React.FocusEvent<HTMLInputElement>) {
    const name = e.target.name as Field;
    if (!leadFields.includes(name)) return;
    const err = validate(name, e.target.value);
    setErrors((prev) => ({ ...prev, [name]: err || undefined }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (String(data.get("company_website") ?? "")) return; // honeypot: bot, abaikan diam-diam

    const lead = Object.fromEntries(leadFields.map((k) => [k, String(data.get(k) ?? "").trim()])) as Lead;
    const nextErrors: Partial<Record<Field, string>> = {};
    for (const k of leadFields) {
      const err = validate(k, lead[k]);
      if (err) nextErrors[k] = err;
    }
    setErrors(nextErrors);
    const firstInvalid = leadFields.find((k) => nextErrors[k]);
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

    if (!token) {
      setStatus("error");
      setMessage(captchaFailed ? f.errors.captchaUnavailable : f.errors.captchaPending);
      return;
    }

    setStatus("submitting");
    setMessage("");
    const res = await submitLead(lead, token);
    if (res.ok) {
      track(events.form, { via: "email" });
      router.push("/terima-kasih/");
    } else {
      setStatus("error");
      setMessage(f.errors[res.error]);
      setCaptchaAttempt((n) => n + 1);
    }
  }

  const submitting = status === "submitting";

  return (
    <form ref={formRef} noValidate onSubmit={onSubmit} aria-describedby="form-status" className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {leadFields.map((name) => {
          const field = f.fields[name];
          const isRequired = requiredFields.includes(name);
          const err = errors[name];
          const id = `lead-${name}`;
          return (
            <div key={name} className={name === "facility" || name === "simrs" ? "sm:col-span-2" : ""}>
              <label
                htmlFor={id}
                className="flex items-baseline justify-between gap-2 text-[0.9375rem] font-semibold text-ink"
              >
                {field.label}
                {!isRequired && <span className="text-[0.75rem] font-medium text-ink-soft">{f.optional}</span>}
              </label>
              {name === "simrs" ? (
                <div className="relative mt-1.5">
                  <select
                    id={id}
                    name={name}
                    defaultValue=""
                    className={`${controlCls} appearance-none border-line-strong pr-11 hover:border-brand-600/60`}
                  >
                    <option value="">{field.placeholder}</option>
                    {f.simrsOptions.map((o) => (
                      <option key={o}>{o}</option>
                    ))}
                  </select>
                  <svg
                    viewBox="0 0 16 16"
                    className="pointer-events-none absolute top-1/2 right-3.5 size-4 -translate-y-1/2 text-ink-soft"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="m4 6 4 4 4-4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              ) : (
                <input
                  id={id}
                  name={name}
                  type={name === "whatsapp" ? "tel" : "text"}
                  inputMode={name === "whatsapp" ? "tel" : undefined}
                  autoComplete={field.autoComplete}
                  placeholder={field.placeholder}
                  maxLength={MAX_FIELD_LENGTH}
                  required={isRequired}
                  aria-required={isRequired}
                  aria-invalid={err ? true : undefined}
                  aria-describedby={err ? `${id}-error` : undefined}
                  onBlur={onBlur}
                  className={`mt-1.5 ${controlCls} placeholder:text-ink-soft/60 ${
                    err ? "border-[#DC2626]" : "border-line-strong hover:border-brand-600/60"
                  }`}
                />
              )}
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

      {siteKey && <Turnstile key={captchaAttempt} siteKey={siteKey} onToken={setToken} onFailed={setCaptchaFailed} />}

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
        {submitting && <Spinner />}
        {submitting ? f.submitting : f.submit}
      </button>

      <div className="text-[0.8125rem] leading-relaxed text-ink-soft">
        <p className="font-semibold text-ink">{f.note}</p>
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
