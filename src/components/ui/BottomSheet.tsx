"use client";

import { useEffect, useRef } from "react";

type Props = {
  open: boolean;
  onClose: () => void;
  title: string;
  closeLabel: string;
  children: React.ReactNode;
  id?: string;
};

/**
 * Bottom sheet berbasis <dialog> native: Escape, fokus terkunci, dan latar inert
 * ditangani browser. Bisa ditutup dengan tap latar, tombol tutup, atau geser ke bawah.
 */
export function BottomSheet({ open, onClose, title, closeLabel, children, id }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{ y: number; dy: number } | null>(null);

  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
  }, [open]);

  function onPointerDown(e: React.PointerEvent) {
    drag.current = { y: e.clientY, dy: 0 };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  }
  function onPointerMove(e: React.PointerEvent) {
    if (!drag.current || !panelRef.current) return;
    const dy = Math.max(0, e.clientY - drag.current.y);
    drag.current.dy = dy;
    panelRef.current.style.transform = `translateY(${dy}px)`;
  }
  function onPointerUp() {
    if (!drag.current || !panelRef.current) return;
    const { dy } = drag.current;
    drag.current = null;
    panelRef.current.style.transform = "";
    if (dy > 80) onClose();
  }

  return (
    <dialog
      ref={ref}
      id={id}
      aria-label={title}
      className="sheet lg:hidden"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={panelRef}
        className="rounded-t-[28px] bg-white pb-[max(1.25rem,env(safe-area-inset-bottom))] shadow-[0_-20px_50px_-20px_rgb(11_18_54/0.4)] transition-transform duration-200"
      >
        <div
          className="flex touch-none justify-center pt-3 pb-2"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
        >
          <span aria-hidden="true" className="h-1.5 w-11 rounded-full bg-navy-900/15" />
        </div>
        <div className="flex items-center justify-between px-5 pb-2">
          <p className="text-sm font-bold text-ink-soft">{title}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="-mr-2 grid size-11 place-items-center rounded-full text-ink transition hover:bg-brand-50 active:scale-95"
          >
            <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden="true">
              <path d="m6 6 12 12M18 6 6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {children}
      </div>
    </dialog>
  );
}
