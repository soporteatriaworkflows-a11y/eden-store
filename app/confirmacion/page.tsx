import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Pedido simulado",
};

/**
 * Confirmación — Fase 1.
 * Muestra la pantalla que verá la clienta al aprobarse un pago real.
 * Aquí todo es simulado: no existe pedido, número real ni correo enviado.
 */
export default function ConfirmacionPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 sm:px-6">
      <div className="rounded-[20px] border border-humo bg-white/70 px-6 py-12 text-center sm:px-12">
        <span
          aria-hidden
          className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-oro text-oro"
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="m5 13 4 4L19 7" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>

        <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-vino">
          Simulación · Fase 1
        </p>
        <h1 className="mt-2 font-serif text-4xl font-medium text-tinta">
          Gracias. Tu pedido está en camino a ser real.
        </h1>
        <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-cacao">
          Esta es la pantalla de confirmación que verá la clienta cuando un
          pago sea aprobado. En la versión final incluirá el número de pedido,
          el resumen de piezas y el enlace de seguimiento seguro.
        </p>

        <dl className="mx-auto mt-8 max-w-sm space-y-3 border-y border-humo py-5 text-left text-sm">
          <div className="flex justify-between">
            <dt className="text-cacao">Número de pedido</dt>
            <dd className="font-semibold text-tinta">EDEN-DEMO</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-cacao">Estado</dt>
            <dd className="font-semibold text-tinta">PAGO SIMULADO</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-cacao">Confirmación por correo</dt>
            <dd className="text-cacao">Se activa en Fase 2</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-cacao">Despacho</dt>
            <dd className="text-cacao">Envíos desde Cali</dd>
          </div>
        </dl>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link href="/tienda" className="btn-primary">
            Volver a la tienda
          </Link>
          <Link href="/" className="btn-outline">
            Ir al inicio
          </Link>
        </div>
      </div>
    </div>
  );
}
