import type { Metadata } from "next";
import Link from "next/link";
import { SIZE_PREVIEW } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Guía de tallas",
  description:
    "Cómo tomar tus medidas para encontrar tu ajuste EDEN. Tabla de medidas por confirmar con inventario.",
};

const MEASURES = [
  {
    name: "Busto",
    how: "Rodea la parte más llena del busto con la cinta paralela al piso, sin apretar.",
  },
  {
    name: "Bajo busto",
    how: "Mide justo debajo del busto, donde asienta la banda del brasier.",
  },
  {
    name: "Cintura",
    how: "Mide la parte más estrecha del torso, normalmente arriba del ombligo.",
  },
  {
    name: "Cadera",
    how: "Mide la parte más llena de la cadera, con los pies juntos.",
  },
];

export default function GuiaDeTallasPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="font-serif text-4xl font-medium text-tinta sm:text-5xl">
        Encuentra tu ajuste
      </h1>
      <p className="mt-3 max-w-xl text-sm leading-relaxed text-cacao">
        Cuatro medidas, una cinta métrica y cinco minutos. Mide sobre ropa
        interior ligera o directamente sobre la piel, y anota en centímetros.
      </p>

      <ol className="mt-8 space-y-4">
        {MEASURES.map((m, i) => (
          <li key={m.name} className="flex gap-4 rounded-[18px] border border-humo bg-white/60 p-5">
            <span className="font-serif text-3xl font-medium text-oro">
              {i + 1}
            </span>
            <div>
              <h2 className="text-sm font-semibold uppercase tracking-[0.14em] text-tinta">
                {m.name}
              </h2>
              <p className="mt-1 text-sm text-cacao">{m.how}</p>
            </div>
          </li>
        ))}
      </ol>

      <section className="mt-10">
        <h2 className="font-serif text-2xl font-medium text-tinta">
          Tabla de medidas
        </h2>
        <p className="mt-2 text-sm text-cacao">
          <span className="tag-pendiente">Por confirmar</span>{" "}
          <span className="ml-1">
            Los rangos en centímetros por talla se publican al confirmar el
            inventario real. No publicamos equivalencias inventadas.
          </span>
        </p>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-tinta/20 text-left">
                <th className="py-3 pr-4 text-xs font-semibold uppercase tracking-[0.14em] text-tinta">
                  Talla
                </th>
                {MEASURES.map((m) => (
                  <th
                    key={m.name}
                    className="py-3 pr-4 text-xs font-semibold uppercase tracking-[0.14em] text-tinta"
                  >
                    {m.name} (cm)
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {SIZE_PREVIEW.map((size) => (
                <tr key={size} className="border-b border-humo">
                  <td className="py-3 pr-4 font-semibold">{size}</td>
                  {MEASURES.map((m) => (
                    <td key={m.name} className="py-3 pr-4 text-cacao">
                      —
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-10 rounded-[18px] border border-humo bg-white/60 p-6">
        <h2 className="font-serif text-xl font-medium text-tinta">
          ¿Entre dos tallas?
        </h2>
        <p className="mt-2 text-sm text-cacao">
          Cuando publiquemos la tabla definitiva incluiremos la recomendación
          por pieza. Mientras tanto, guarda tus medidas: son la referencia que
          usaremos para ayudarte a elegir.
        </p>
        <Link href="/tienda" className="btn-outline mt-5">
          Volver a la tienda
        </Link>
      </section>
    </div>
  );
}
