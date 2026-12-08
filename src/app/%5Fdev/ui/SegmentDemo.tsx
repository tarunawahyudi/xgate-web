"use client";

import { useState } from "react";
import { SegmentedControl } from "@/components/ui/SegmentedControl";

const options = [
  { id: "sebelum", label: "Sebelum" },
  { id: "sesudah", label: "Sesudah" },
] as const;

export function SegmentDemo() {
  const [v, setV] = useState<string>("sebelum");
  return (
    <div className="max-w-sm">
      <SegmentedControl options={options} value={v} onChange={setV} label="Bandingkan kondisi" idPrefix="dev-seg" />
      {options.map((o) => (
        <div
          key={o.id}
          role="tabpanel"
          id={`dev-seg-panel-${o.id}`}
          aria-labelledby={`dev-seg-tab-${o.id}`}
          hidden={v !== o.id}
          className="mt-3 rounded-[12px] border border-line bg-white p-4 text-sm"
        >
          Panel: {o.label}
        </div>
      ))}
    </div>
  );
}
