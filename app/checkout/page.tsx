"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { getProduct } from "@/lib/catalog";
import { useBag } from "@/lib/bag";

/**
 * Checkout visual — Fase 1.
 * Checkout de invitada (sin cuenta). Los métodos de pago reales (Wompi y
 * transferencia Davivienda) se muestran deshabilitados: se conectan en
 * Fase 2. El único flujo activo es la simulación, que no guarda ni envía
 * ningún dato.
 */
export default function CheckoutPage() {
  const router = useRouter();
  const { lines, totalItems, clear } = useBag();

  function handleSimulate(e: React.FormEvent) {
    e.preventDefault();
    clear();
    router.push("/confirmacion");
  }

  if (lines.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6">
        <h1 className="font-serif text-4xl font-medium text-tinta">
          Nada para pagar aún
        </h1>
        <p className="mt-3 text-sm text-cacao">
          Añade una pieza a tu bolsa antes de pasar al checkout.
        </p>
        <Link href="/tienda" className="btn-primary mt-8">
          Ir a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-serif text-4xl font-medium text-tinta sm:text-5xl">
        Checkout
      </h1>
      <p className="mt-2 max-w-lg text-sm text-cacao">
        Compra como invitada — no necesitas crear una cuenta. En esta vista
        previa ningún dato se guarda ni se envía.
      </p>

      <form
        onSubmit={handleSimulate}
        className="mt-8 grid gap-10 lg:grid-cols-[1fr_360px]"
      >
        <div className="space-y-10">
          {/* Paso 1: contacto */}
          <section>
            <h2 className="flex items-baseline gap-3 font-serif text-2xl font-medium text-tinta">
              <span className="text-oro">1</span> Contacto
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="email" className="field-label">
                  Correo electrónico
                </label>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  placeholder="tu@correo.com"
                  className="input-field"
                />
              </div>
              <div>
                <label htmlFor="phone" className="field-label">
                  WhatsApp / celular
                </label>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="300 000 0000"
                  className="input-field"
                />
              </div>
            </div>
          </section>

          {/* Paso 2: envío */}
          <section>
            <h2 className="flex items-baseline gap-3 font-serif text-2xl font-medium text-tinta">
              <span className="text-oro">2</span> Envío
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="field-label">
                  Nombre completo
                </label>
                <input
                  id="name"
                  autoComplete="name"
                  placeholder="Nombre y apellido"
                  className="input-field"
                />
              </div>
              <div>
                <label htmlFor="address" className="field-label">
                  Dirección
                </label>
                <input
                  id="address"
                  autoComplete="street-address"
                  placeholder="Calle, número, apto"
                  className="input-field"
                />
              </div>
              <div>
                <label htmlFor="city" className="field-label">
                  Ciudad
                </label>
                <input
                  id="city"
                  autoComplete="address-level2"
                  placeholder="Cali"
                  className="input-field"
                />
              </div>
              <div>
                <label htmlFor="department" className="field-label">
                  Departamento
                </label>
                <input
                  id="department"
                  autoComplete="address-level1"
                  placeholder="Valle del Cauca"
                  className="input-field"
                />
              </div>
            </div>
            <p className="mt-3 text-xs text-cacao">
              Envíos desde Cali a todo el país. Tarifas por confirmar en
              Fase 2.
            </p>
          </section>

          {/* Paso 3: pago */}
          <section>
            <h2 className="flex items-baseline gap-3 font-serif text-2xl font-medium text-tinta">
              <span className="text-oro">3</span> Pago
            </h2>
            <div className="mt-4 space-y-3">
              <div
                aria-disabled
                className="flex items-center justify-between rounded-2xl border border-humo bg-white/40 p-4 opacity-60"
              >
                <div>
                  <p className="text-sm font-semibold text-tinta">
                    Wompi — tarjetas, PSE, Nequi
                  </p>
                  <p className="text-xs text-cacao">
                    Checkout seguro alojado por Wompi.
                  </p>
                </div>
                <span className="tag-pendiente">Se activa en Fase 2</span>
              </div>

              <div
                aria-disabled
                className="flex items-center justify-between rounded-2xl border border-humo bg-white/40 p-4 opacity-60"
              >
                <div>
                  <p className="text-sm font-semibold text-tinta">
                    Transferencia Davivienda
                  </p>
                  <p className="text-xs text-cacao">
                    Instrucciones al confirmar el pedido; verificación manual.
                  </p>
                </div>
                <span className="tag-pendiente">Se activa en Fase 2</span>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-oro/60 bg-oro/5 p-4">
                <div>
                  <p className="text-sm font-semibold text-tinta">
                    Pago simulado (vista previa)
                  </p>
                  <p className="text-xs text-cacao">
                    No se procesa dinero ni se crea un pedido real.
                  </p>
                </div>
                <span
                  aria-hidden
                  className="h-4 w-4 rounded-full border-4 border-oro"
                />
              </div>
            </div>
          </section>
        </div>

        {/* Resumen */}
        <aside className="h-fit rounded-2xl border border-humo bg-white/70 p-6">
          <h2 className="font-serif text-2xl font-medium text-tinta">
            Tu pedido
          </h2>
          <ul className="mt-4 space-y-4">
            {lines.map((line) => {
              const product = getProduct(line.productSlug);
              if (!product) return null;
              return (
                <li
                  key={`${line.productSlug}-${line.size}`}
                  className="flex items-center gap-3"
                >
                  <div className="relative aspect-product w-14 flex-none overflow-hidden rounded-lg bg-cacao/10">
                    <Image
                      src={product.images[0].src}
                      alt=""
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 text-sm">
                    <p className="font-medium leading-snug text-tinta">
                      {product.name}
                    </p>
                    <p className="text-xs text-cacao">
                      Talla {line.size} · x{line.quantity}
                    </p>
                  </div>
                </li>
              );
            })}
          </ul>
          <dl className="mt-5 space-y-2 border-t border-humo pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-cacao">
                Subtotal ({totalItems}{" "}
                {totalItems === 1 ? "artículo" : "artículos"})
              </dt>
              <dd className="text-cacao">Por confirmar</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-cacao">Envío</dt>
              <dd className="text-cacao">Por confirmar</dd>
            </div>
            <div className="flex justify-between pt-1">
              <dt className="font-semibold text-tinta">Total (COP)</dt>
              <dd className="font-semibold text-tinta">Por confirmar</dd>
            </div>
          </dl>
          <button type="submit" className="btn-primary mt-5 w-full">
            Confirmar pedido simulado
          </button>
          <p className="mt-3 text-center text-[11px] leading-relaxed text-cacao/80">
            Vista previa Fase 1 · sin cobros, sin datos guardados.
          </p>
        </aside>
      </form>
    </div>
  );
}
