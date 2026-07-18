/**
 * Banner permanente de la Fase 1: deja claro que la tienda es una vista
 * previa sin inventario real y sin pagos. Se retira al conectar Fase 2.
 */
export function PhaseBanner() {
  return (
    <div className="bg-vino px-4 py-2 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-marfil">
      Vista previa · Fase 1 — inventario por confirmar · pagos desactivados
    </div>
  );
}
