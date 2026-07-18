import type { Metadata } from "next";
import { PRODUCTS } from "@/lib/catalog";

export const metadata: Metadata = { title: "Inventario" };

/**
 * Inventario — demo visual.
 * No existen variantes reales todavía: la tabla muestra una fila por
 * producto con talla, stock y umbral pendientes. El CSV del dueño es la
 * fuente de verdad que poblará esta vista en Fase 2.
 */
export default function AdminInventarioPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-tinta">Inventario</h1>
      <p className="mt-1 text-sm text-cacao">
        El stock por variante (SKU · talla · color) llega con el import del
        CSV de inventario. Nada se inventa aquí.
      </p>

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        <section className="rounded-2xl border border-humo bg-white p-4">
          <h2 className="text-sm font-semibold text-tinta">
            Importar CSV de inventario
          </h2>
          <p className="mt-1 text-xs text-cacao">
            Validará encabezados, SKUs únicos, stock entero ≥ 0 y precio en
            COP antes de escribir. Import todo-o-nada.
          </p>
          <button type="button" disabled className="btn-outline mt-4 !min-h-11 !px-4 text-xs">
            Importar — Fase 2
          </button>
        </section>
        <section className="rounded-2xl border border-humo bg-white p-4">
          <h2 className="text-sm font-semibold text-tinta">
            Ajuste manual con auditoría
          </h2>
          <p className="mt-1 text-xs text-cacao">
            Todo ajuste pedirá motivo y quedará en el historial de
            movimientos (IN / ADJUST / SOLD / RELEASE).
          </p>
          <button type="button" disabled className="btn-outline mt-4 !min-h-11 !px-4 text-xs">
            Ajustar — Fase 2
          </button>
        </section>
      </div>

      <div className="mt-5 overflow-x-auto rounded-2xl border border-humo">
        <table className="w-full min-w-[640px] border-collapse text-sm">
          <thead className="bg-marfil/70 text-left">
            <tr>
              {["Producto", "SKU", "Talla", "Color", "Stock", "Umbral bajo"].map(
                (h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-cacao"
                  >
                    {h}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-humo">
            {PRODUCTS.map((p) => (
              <tr key={p.id} className="bg-white">
                <td className="px-4 py-3 font-medium text-tinta">{p.name}</td>
                <td className="px-4 py-3">
                  <span className="tag-pendiente">Pendiente</span>
                </td>
                <td className="px-4 py-3 text-cacao">Por definir</td>
                <td className="px-4 py-3 text-cacao">{p.color}</td>
                <td className="px-4 py-3 text-cacao">—</td>
                <td className="px-4 py-3 text-cacao">—</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
