"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Footer() {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return null;

  return (
    <footer className="bg-obsidiana text-marfil">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p className="font-serif text-3xl font-semibold tracking-[0.35em]">
              EDEN
            </p>
            <p className="mt-3 max-w-xs font-serif text-lg italic text-marfil/80">
              Para vestir lo que eliges sentir.
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.16em] text-oro">
              Envíos desde Cali
            </p>
          </div>

          <nav aria-label="Tienda">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-marfil/60">
              Tienda
            </p>
            <ul className="mt-4 space-y-2 text-sm text-marfil/85">
              <li>
                <Link href="/tienda" className="hover:text-oro">
                  Todas las piezas
                </Link>
              </li>
              <li>
                <Link href="/tienda#capsulas" className="hover:text-oro">
                  Colecciones
                </Link>
              </li>
              <li>
                <Link href="/guia-de-tallas" className="hover:text-oro">
                  Guía de tallas
                </Link>
              </li>
              <li>
                <Link href="/bolsa" className="hover:text-oro">
                  Bolsa
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-marfil/60">
              Ayuda y políticas
            </p>
            <ul className="mt-4 space-y-2 text-sm text-marfil/50">
              <li>Envíos — disponible en Fase 2</li>
              <li>Cambios y devoluciones — disponible en Fase 2</li>
              <li>Términos y privacidad — disponible en Fase 2</li>
              <li>Contacto — disponible en Fase 2</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-marfil/15 pt-6 text-[11px] uppercase tracking-[0.14em] text-marfil/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} EDEN · Cali, Colombia</p>
          <Link href="/admin" className="hover:text-oro">
            Admin (demo visual)
          </Link>
        </div>
      </div>
    </footer>
  );
}
