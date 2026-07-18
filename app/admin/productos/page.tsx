import type { Metadata } from "next";
import Image from "next/image";
import { PRODUCTS, getCapsule } from "@/lib/catalog";

export const metadata: Metadata = { title: "Productos" };

export default function AdminProductosPage() {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-tinta">Productos</h1>
          <p className="mt-1 text-sm text-cacao">
            {PRODUCTS.length} conjuntos según fotografía real. Todos en
            BORRADOR hasta confirmar inventario.
          </p>
        </div>
        <button type="button" disabled className="btn-outline !min-h-11 !px-4 text-xs">
          Nuevo producto — Fase 2
        </button>
      </div>

      <div className="mt-5 overflow-x-auto rounded-2xl border border-humo">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead className="bg-marfil/70 text-left">
            <tr>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-cacao">
                Producto
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-cacao">
                Colección
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-cacao">
                SKU
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-cacao">
                Precio (COP)
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-cacao">
                Fotos
              </th>
              <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-cacao">
                Estado
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-humo">
            {PRODUCTS.map((p) => (
              <tr key={p.id} className="bg-white">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="relative h-12 w-10 flex-none overflow-hidden rounded-lg bg-cacao/10">
                      <Image
                        src={p.images[0].src}
                        alt=""
                        fill
                        sizes="40px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-medium text-tinta">{p.name}</p>
                      <p className="text-xs text-cacao">/{p.slug}</p>
                    </div>
                  </div>
                </td>
                <td className="px-4 py-3 text-cacao">
                  {getCapsule(p.capsule)?.name}
                </td>
                <td className="px-4 py-3">
                  <span className="tag-pendiente">Pendiente</span>
                </td>
                <td className="px-4 py-3">
                  <span className="tag-pendiente">Pendiente</span>
                </td>
                <td className="px-4 py-3 tabular-nums text-cacao">
                  {p.images.length}
                </td>
                <td className="px-4 py-3">
                  <span className="rounded-lg border border-cacao/40 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cacao">
                    Borrador
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
