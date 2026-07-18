"use client";

/**
 * Bolsa de compras — Fase 1.
 * Estado local en React context + localStorage. Sin backend, sin precios
 * (PENDIENTE_DE_INVENTARIO) y sin reserva de stock: eso llega en Fase 2
 * con Supabase. La cantidad se limita a 3 por línea solo para mantener
 * una UI razonable sin datos reales de stock.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { SizePreview } from "@/lib/catalog";

export interface BagLine {
  productSlug: string;
  /** Talla de referencia visual — la curva real es PENDIENTE_DE_INVENTARIO. */
  size: SizePreview;
  quantity: number;
}

interface BagContextValue {
  lines: BagLine[];
  totalItems: number;
  addLine: (productSlug: string, size: SizePreview) => void;
  updateQuantity: (productSlug: string, size: SizePreview, quantity: number) => void;
  updateSize: (productSlug: string, from: SizePreview, to: SizePreview) => void;
  removeLine: (productSlug: string, size: SizePreview) => void;
  clear: () => void;
}

const STORAGE_KEY = "eden-fase1-bolsa";
export const MAX_QTY_FASE1 = 3;

const BagContext = createContext<BagContextValue | null>(null);

function mergeLines(lines: BagLine[]): BagLine[] {
  const merged = new Map<string, BagLine>();
  for (const line of lines) {
    const key = `${line.productSlug}::${line.size}`;
    const prev = merged.get(key);
    merged.set(key, {
      ...line,
      quantity: Math.min(MAX_QTY_FASE1, (prev?.quantity ?? 0) + line.quantity),
    });
  }
  return [...merged.values()];
}

export function BagProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<BagLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) setLines(mergeLines(JSON.parse(raw) as BagLine[]));
    } catch {
      // Estado corrupto: se parte de bolsa vacía.
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
  }, [lines, hydrated]);

  const addLine = useCallback((productSlug: string, size: SizePreview) => {
    setLines((prev) =>
      mergeLines([...prev, { productSlug, size, quantity: 1 }]),
    );
  }, []);

  const updateQuantity = useCallback(
    (productSlug: string, size: SizePreview, quantity: number) => {
      setLines((prev) =>
        prev
          .map((l) =>
            l.productSlug === productSlug && l.size === size
              ? { ...l, quantity: Math.max(0, Math.min(MAX_QTY_FASE1, quantity)) }
              : l,
          )
          .filter((l) => l.quantity > 0),
      );
    },
    [],
  );

  const updateSize = useCallback(
    (productSlug: string, from: SizePreview, to: SizePreview) => {
      setLines((prev) =>
        mergeLines(
          prev.map((l) =>
            l.productSlug === productSlug && l.size === from
              ? { ...l, size: to }
              : l,
          ),
        ),
      );
    },
    [],
  );

  const removeLine = useCallback((productSlug: string, size: SizePreview) => {
    setLines((prev) =>
      prev.filter((l) => !(l.productSlug === productSlug && l.size === size)),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const value = useMemo<BagContextValue>(
    () => ({
      lines,
      totalItems: lines.reduce((acc, l) => acc + l.quantity, 0),
      addLine,
      updateQuantity,
      updateSize,
      removeLine,
      clear,
    }),
    [lines, addLine, updateQuantity, updateSize, removeLine, clear],
  );

  return <BagContext.Provider value={value}>{children}</BagContext.Provider>;
}

export function useBag(): BagContextValue {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag debe usarse dentro de <BagProvider>");
  return ctx;
}
