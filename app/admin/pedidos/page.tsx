import type { Metadata } from "next";

export const metadata: Metadata = { title: "Pedidos" };

const STATUS_FILTERS = [
  "Todos",
  "Pendiente de pago",
  "Transferencia por verificar",
  "Pagado",
  "Empacando",
  "Despachado",
  "Cancelado",
];

/**
 * Pedidos — demo visual con estado vacío honesto: no hay pedidos reales
 * en Fase 1 y no se fabrican datos de clientas.
 */
export default function AdminPedidosPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold text-tinta">Pedidos</h1>
      <p className="mt-1 text-sm text-cacao">
        La cola de pedidos con estados controlados (sin saltos que rompan
        stock o pago) se conecta en Fase 2.
      </p>

      <div className="mt-5 flex flex-wrap gap-2" aria-label="Filtros de estado (vista previa)">
        {STATUS_FILTERS.map((f, i) => (
          <span
            key={f}
            className={`rounded-xl border px-3 py-1.5 text-xs font-medium ${
              i === 0
                ? "border-tinta bg-tinta text-marfil"
                : "border-humo text-cacao"
            }`}
          >
            {f}
          </span>
        ))}
      </div>

      <div className="mt-5 rounded-2xl border border-humo bg-white px-6 py-20 text-center">
        <p className="text-lg font-semibold text-tinta">Aún no hay pedidos</p>
        <p className="mx-auto mt-2 max-w-sm text-sm text-cacao">
          Cuando la tienda esté activa, aquí verás cada pedido con su número,
          estado de pago, piezas reservadas y datos de despacho — sin tocar
          SQL.
        </p>
      </div>
    </div>
  );
}
