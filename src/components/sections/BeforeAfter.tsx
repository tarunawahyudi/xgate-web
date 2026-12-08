"use client";

import { useState } from "react";
import { Check, X } from "lucide-react";
import { SegmentedControl } from "@/components/ui/SegmentedControl";
import { beforeAfter as ba } from "@/content/landing";

const tabs = [
  { id: "sebelum", label: ba.before.label },
  { id: "sesudah", label: ba.after.label },
] as const;

function Sheet({ kind, hiddenOnMobile }: { kind: "sebelum" | "sesudah"; hiddenOnMobile: boolean }) {
  const after = kind === "sesudah";
  const meta = after ? ba.after : ba.before;
  return (
    <div
      role="tabpanel"
      id={`ba-panel-${kind}`}
      aria-labelledby={`ba-tab-${kind}`}
      className={`${hiddenOnMobile ? "hidden md:block" : "block"} overflow-hidden rounded-[20px] border ${
        after ? "border-green-700/25 bg-white shadow-soft" : "border-line bg-[#F1F4F3]"
      }`}
    >
      <div
        className={`flex items-center justify-between border-b border-dashed px-5 py-3 font-mono text-[0.75rem] tracking-[0.04em] ${
          after ? "border-line text-green-800" : "border-[#D9DFDD] text-ink-muted"
        }`}
      >
        <span>{meta.code}</span>
        <span
          className={`rounded-full px-2.5 py-0.5 ${after ? "bg-mint-100 text-green-900" : "bg-[#E2E7E5] text-ink"}`}
        >
          {meta.label}
        </span>
      </div>
      <ul className="px-5 py-2">
        {ba.rows.map((r) => (
          <li
            key={r[0]}
            className="flex items-start gap-3 border-b border-dashed border-black/[0.06] py-3.5 last:border-0"
          >
            {after ? (
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-mint-100 text-green-700">
                <Check className="size-3.5" aria-hidden="true" strokeWidth={3} />
              </span>
            ) : (
              <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-[#E2E7E5] text-ink-muted">
                <X className="size-3.5" aria-hidden="true" strokeWidth={2.5} />
              </span>
            )}
            <span
              className={`text-[0.9375rem] leading-snug ${after ? "font-semibold text-green-900" : "text-ink-muted"}`}
            >
              {after ? r[1] : r[0]}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/** Dua lembar rekam medis berdampingan; di mobile menjadi segmented control. */
export function BeforeAfterCompare() {
  const [tab, setTab] = useState<string>("sesudah");
  return (
    <>
      <SegmentedControl
        options={tabs}
        value={tab}
        onChange={setTab}
        label={ba.toggleLabel}
        idPrefix="ba"
        className="mt-8 md:hidden"
      />
      <div className="mt-5 grid gap-4 md:mt-10 md:grid-cols-2 md:gap-5">
        <Sheet kind="sebelum" hiddenOnMobile={tab !== "sebelum"} />
        <Sheet kind="sesudah" hiddenOnMobile={tab !== "sesudah"} />
      </div>
    </>
  );
}
