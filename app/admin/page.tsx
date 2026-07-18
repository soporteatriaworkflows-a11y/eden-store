import { PRODUCTS } from "@/lib/catalog";

/**
 * Resumen admin — demo visual.
 * Contadores en cero y colas vacías porque aún no existen pedidos reales:
 * estados vacíos honestos, no datos fabricados.
 */
export default function AdminResumenPage() {
  const stats = [
    { label: "Pedidos pendientes", value: "0" },
    { label: "Ingresos pagados (COP)", value: "$0" },
    { label: "Productos en borrador", value: String(PRODUCTS.length) },
    { label: "Variantes con stock bajo", value: "—" },
  ];

  const queues = [
    {
      title: "Pagos por verificar",
      empty: "Sin transferencias manuales por revisar.",
    },
    { title: "Por empacar", empty: "Ningún pedido pagado en cola." },
    { title: "Por despachar", empty: "Nada listo para transportadora." },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold text-tinta">Resumen</h1>
      <p className="mt-1 text-sm text-cacao">
        Operación del día. Los contadores se conectan a datos reales en
        Fase 2.
      </p>

      <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-2xl border border-humo bg-marfil/60 p-4">
            <dt className="text-xs font-medium uppercase tracking-wider text-cacao">
              {s.label}
            </dt>
            <dd className="mt-2 text-3xl font-bold tabular-nums text-tinta">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-10 text-lg font-bold text-tinta">Cola de trabajo</h2>
      <div className="mt-3 grid gap-3 md:grid-cols-3">
        {queues.map((q) => (
          <section key={q.title} className="rounded-2xl border border-humo p-4">
            <h3 className="text-sm font-semibold text-tinta">{q.title}</h3>
            <p className="mt-6 pb-4 text-center text-sm text-cacao">
              {q.empty}
            </p>
          </section>
        ))}
      </div>

      <div className="mt-10 rounded-2xl border border-oro/50 bg-oro/5 p-4 text-sm text-cacao">
        <p className="font-semibold text-tinta">Siguiente paso del dueño</p>
        <p className="mt-1">
          Completar el CSV de inventario (SKU, talla, color, precio, costo,
          stock) para reemplazar los datos PENDIENTE_DE_INVENTARIO de esta
          vista previa.
        </p>
      </div>
    </div>
  );
}
