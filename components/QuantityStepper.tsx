"use client";

import { MAX_QTY_FASE1 } from "@/lib/bag";

export function QuantityStepper({
  quantity,
  onChange,
  label,
}: {
  quantity: number;
  onChange: (next: number) => void;
  label: string;
}) {
  return (
    <div
      className="inline-flex items-center overflow-hidden rounded-[10px] border border-humo bg-white"
      role="group"
      aria-label={`Cantidad de ${label}`}
    >
      <button
        type="button"
        onClick={() => onChange(quantity - 1)}
        aria-label="Restar una unidad"
        className="flex h-11 w-11 items-center justify-center text-lg text-tinta hover:bg-marfil"
      >
        −
      </button>
      <span className="w-8 text-center text-sm font-semibold tabular-nums">
        {quantity}
      </span>
      <button
        type="button"
        onClick={() => onChange(quantity + 1)}
        disabled={quantity >= MAX_QTY_FASE1}
        aria-label="Sumar una unidad"
        className="flex h-11 w-11 items-center justify-center text-lg text-tinta hover:bg-marfil disabled:opacity-40"
      >
        +
      </button>
    </div>
  );
}
