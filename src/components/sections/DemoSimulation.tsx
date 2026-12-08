"use client";

import { useEffect, useRef, useState } from "react";
import { Play, RotateCcw } from "lucide-react";
import { Chip, type ChipStatus } from "@/components/ui/Chip";
import { demo } from "@/content/landing";
import { events, track } from "@/lib/analytics";

const sim = demo.sim;
/** -1 = belum diputar; 0..2 = langkah aktif; 3 = selesai. */
type Phase = -1 | 0 | 1 | 2 | 3;

const chipFor: Record<number, { status: ChipStatus; label: string }> = {
  [-1]: { status: "neutral", label: sim.steps[0].status },
  0: { status: "neutral", label: sim.steps[0].status },
  1: { status: "held", label: sim.steps[1].status },
  2: { status: "ok", label: sim.steps[2].status },
  3: { status: "ok", label: sim.steps[2].status },
};

/**
 * Demo interaktif mini: pasien didaftarkan → data dikirim → status Terkirim.
 * Berjalan hanya saat tombol ditekan (sekali), tidak berulang sendiri.
 */
export function DemoSimulation() {
  const [phase, setPhase] = useState<Phase>(-1);
  const [logs, setLogs] = useState(0);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  function play() {
    timers.current.forEach(clearTimeout);
    timers.current = [];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const step = reduce ? 250 : 1100;
    setPhase(0);
    setLogs(1);
    const at = (ms: number, fn: () => void) => timers.current.push(window.setTimeout(fn, ms));
    at(step, () => {
      setPhase(1);
      setLogs(2);
    });
    at(step * 1.8, () => setLogs(3));
    at(step * 2.6, () => {
      setPhase(2);
      setLogs(4);
    });
    at(step * 3.4, () => setPhase(3));
    track(events.simulation);
  }

  const running = phase >= 0 && phase < 3;
  const chip = chipFor[phase];
  const current = phase < 0 ? null : sim.steps[Math.min(phase, 2)];

  return (
    <div className="grid gap-5 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
      {/* Langkah */}
      <ol className="grid gap-2.5 self-start" aria-label={sim.label}>
        {sim.steps.map((s, i) => {
          const done = phase > i || phase === 3;
          const active = phase === i;
          return (
            <li
              key={s.title}
              className={`flex gap-4 rounded-[16px] border p-4 transition-colors duration-300 ${
                active ? "border-green-700/40 bg-mint-50" : done ? "border-line bg-white" : "border-line bg-white/60"
              }`}
            >
              <span
                className={`grid size-9 shrink-0 place-items-center rounded-full font-mono text-[0.8125rem] font-medium transition-colors duration-300 ${
                  done ? "bg-green-700 text-white" : active ? "bg-green-900 text-white" : "bg-mint-100 text-green-900"
                }`}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>
                <span className="block font-bold text-green-900">{s.title}</span>
                <span className="mt-0.5 block text-[0.9375rem] text-ink-muted">{s.text}</span>
              </span>
            </li>
          );
        })}
      </ol>

      {/* Kartu rekam medis yang statusnya berubah */}
      <div className="relative overflow-hidden rounded-[20px] border border-line bg-white shadow-soft">
        <div className="flex min-h-11 items-center justify-between gap-3 border-b border-dashed border-line px-5 py-2.5 font-mono text-[0.75rem] text-ink-muted">
          <span>NO. REG: {sim.patient.reg}</span>
          <span>{sim.illustration}</span>
        </div>
        <div className="p-5">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="font-bold text-green-900">{sim.patient.name}</p>
              <p className="mt-0.5 font-mono text-[0.8125rem] text-ink-muted">NIK {sim.patient.nik}</p>
            </div>
            <span className={`transition-transform duration-300 ${phase === 2 ? "scale-110" : "scale-100"}`}>
              <Chip status={chip.status}>{chip.label}</Chip>
            </span>
          </div>
          <dl className="mt-4 grid grid-cols-2 gap-3 border-t border-dashed border-line pt-4 text-[0.875rem]">
            <div>
              <dt className="font-mono text-[0.6875rem] tracking-[0.06em] text-ink-muted">LAYANAN</dt>
              <dd className="mt-0.5 font-semibold text-green-900">{sim.patient.poli}</dd>
            </div>
            <div>
              <dt className="font-mono text-[0.6875rem] tracking-[0.06em] text-ink-muted">DIAGNOSIS · ICD-10</dt>
              <dd className="mt-0.5 font-semibold text-green-900">
                <span className="font-mono">{sim.patient.dx}</span> {sim.patient.dxText}
              </dd>
            </div>
          </dl>

          {/* Progres kirim */}
          <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-mint-100" aria-hidden="true">
            <div
              className="h-full rounded-full bg-green-500 transition-[width] duration-700 ease-out"
              style={{ width: `${phase < 0 ? 0 : phase >= 2 ? 100 : phase === 1 ? 62 : 22}%` }}
            />
          </div>

          <ul
            className="mt-4 min-h-[6.5rem] space-y-1 rounded-[12px] bg-green-950 p-3 font-mono text-[0.75rem] text-mint-100"
            aria-hidden="true"
          >
            {sim.log.slice(0, logs).map((l, i) => (
              <li key={l} className="flex gap-2">
                <span className="text-mint-300">{i === 3 ? "✓" : "›"}</span>
                {l}
              </li>
            ))}
            {logs === 0 && <li className="text-mint-100/70">› Menunggu simulasi diputar</li>}
          </ul>

          <p className="sr-only" aria-live="polite">
            {current ? `${current.title}. Status: ${chip.label}.` : ""}
          </p>

          <button
            type="button"
            onClick={play}
            disabled={running}
            className="mt-5 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-[12px] bg-green-700 px-5 font-bold text-white transition hover:bg-green-800 active:scale-[0.98] disabled:bg-green-700/60 sm:w-auto"
          >
            {phase === 3 ? (
              <RotateCcw className="size-4" aria-hidden="true" />
            ) : (
              <Play className="size-4 fill-current" aria-hidden="true" />
            )}
            {running ? sim.playing : phase === 3 ? sim.replay : sim.play}
          </button>
        </div>
      </div>
    </div>
  );
}
