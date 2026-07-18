"use client";

import Link from "next/link";
import { useState } from "react";
import { SIZE_PREVIEW, type SizePreview } from "@/lib/catalog";
import { useBag } from "@/lib/bag";

/**
 * Selector de talla + añadir a la bolsa (Fase 1).
 * Las tallas son referencia visual: la curva real y el stock por variante
 * son PENDIENTE_DE_INVENTARIO, por eso no se muestra disponibilidad.
 */
export function AddToBag({ productSlug }: { productSlug: string }) {
  const { addLine } = useBag();
  const [size, setSize] = useState<SizePreview | null>(null);
  const [feedback, setFeedback] = useState(false);

  function handleAdd() {
    if (!size) return;
    addLine(productSlug, size);
    setFeedback(true);
    window.setTimeout(() => setFeedback(false), 2400);
  }

  return (
    <div className="space-y-4">
      <div>
        <div className="flex items-baseline justify-between">
          <span className="field-label mb-0">Talla</span>
          <Link
            href="/guia-de-tallas"
            className="text-xs text-cacao underline underline-offset-4 hover:text-tinta"
          >
            Encuentra tu ajuste
          </Link>
        </div>
        <div className="mt-2 flex gap-2" role="group" aria-label="Talla">
          {SIZE_PREVIEW.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setSize(s)}
              aria-pressed={size === s}
              className={`h-12 w-14 rounded-xl border text-sm font-semibold transition-colors duration-editorial ${
                size === s
                  ? "border-tinta bg-tinta text-marfil"
                  : "border-humo bg-white text-tinta hover:border-cacao"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
        <p className="mt-2 text-xs text-cacao">
          Tallas de referencia — curva y disponibilidad por confirmar con
          inventario.
        </p>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        disabled={!size}
        className="btn-primary w-full"
      >
        {size ? "Añadir a la bolsa" : "Elige tu talla"}
      </button>

      <p aria-live="polite" className="min-h-5 text-center text-xs text-cacao">
        {feedback && (
          <>
            Añadido a tu bolsa.{" "}
            <Link href="/bolsa" className="underline underline-offset-4">
              Ver bolsa
            </Link>
          </>
        )}
      </p>
    </div>
  );
}
