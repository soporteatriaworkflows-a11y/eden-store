"use client";

import Image from "next/image";
import Link from "next/link";
import { getProduct, SIZE_PREVIEW, type SizePreview } from "@/lib/catalog";
import { useBag } from "@/lib/bag";
import { QuantityStepper } from "@/components/QuantityStepper";

export default function BolsaPage() {
  const { lines, totalItems, updateQuantity, updateSize, removeLine } =
    useBag();

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-serif text-4xl font-medium text-tinta">
          Tu bolsa está vacía
        </h1>
        <p className="mt-3 text-sm text-cacao">
          Las piezas que elijas te esperan aquí, sin prisa.
        </p>
        <Link href="/tienda" className="btn-primary mt-8">
          Explorar la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-serif text-4xl font-medium text-tinta sm:text-5xl">
        Tu bolsa
      </h1>
      <p className="mt-2 text-sm text-cacao">
        {totalItems} {totalItems === 1 ? "artículo" : "artículos"} · edición
        libre de talla y cantidad.
      </p>

      <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]">
        <ul className="divide-y divide-humo border-y border-humo">
          {lines.map((line) => {
            const product = getProduct(line.productSlug);
            if (!product) return null;
            const cover = product.images[0];
            return (
              <li
                key={`${line.productSlug}-${line.size}`}
                className="flex gap-4 py-5"
              >
                <Link
                  href={`/producto/${product.slug}`}
                  className="relative block aspect-product w-24 flex-none overflow-hidden rounded-xl bg-cacao/10 sm:w-28"
                >
                  <Image
                    src={cover.src}
                    alt={cover.alt}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex flex-1 flex-col gap-3">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <Link
                        href={`/producto/${product.slug}`}
                        className="font-serif text-lg font-medium leading-snug text-tinta"
                      >
                        {product.name}
                      </Link>
                      <p className="mt-0.5 text-xs text-cacao">
                        {product.color} · precio por confirmar
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeLine(line.productSlug, line.size)}
                      className="text-xs uppercase tracking-wider text-cacao underline underline-offset-4 hover:text-senal"
                    >
                      Quitar
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <label className="flex items-center gap-2 text-xs text-cacao">
                      Talla
                      <select
                        value={line.size}
                        onChange={(e) =>
                          updateSize(
                            line.productSlug,
                            line.size,
                            e.target.value as SizePreview,
                          )
                        }
                        className="h-11 rounded-[10px] border border-humo bg-white px-3 text-sm text-tinta"
                      >
                        {SIZE_PREVIEW.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </label>
                    <QuantityStepper
                      quantity={line.quantity}
                      label={product.name}
                      onChange={(next) =>
                        updateQuantity(line.productSlug, line.size, next)
                      }
                    />
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        <aside className="h-fit rounded-2xl border border-humo bg-white/70 p-6">
          <h2 className="font-serif text-2xl font-medium text-tinta">
            Resumen
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between">
              <dt className="text-cacao">Subtotal</dt>
              <dd className="text-cacao">Por confirmar</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-cacao">Envío desde Cali</dt>
              <dd className="text-cacao">Por confirmar</dd>
            </div>
            <div className="flex justify-between border-t border-humo pt-3">
              <dt className="font-semibold text-tinta">Total (COP)</dt>
              <dd className="font-semibold text-tinta">Por confirmar</dd>
            </div>
          </dl>
          <p className="mt-3 text-xs leading-relaxed text-cacao/80">
            Los valores se calculan cuando el inventario confirme precios.
            En esta vista previa no se procesa ningún cobro.
          </p>
          <Link href="/checkout" className="btn-primary mt-5 w-full">
            Ir al checkout
          </Link>
          <Link href="/tienda" className="btn-outline mt-3 w-full">
            Seguir explorando
          </Link>
        </aside>
      </div>
    </div>
  );
}
