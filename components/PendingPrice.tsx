/**
 * Precio en Fase 1: el valor real en COP es PENDIENTE_DE_INVENTARIO,
 * así que nunca se muestra una cifra inventada.
 */
export function PendingPrice({ className = "" }: { className?: string }) {
  return (
    <span className={`text-sm tracking-wide text-cacao ${className}`}>
      Precio por confirmar{" "}
      <span className="text-xs text-cacao/70">(COP)</span>
    </span>
  );
}
