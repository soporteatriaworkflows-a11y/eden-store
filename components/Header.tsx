"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useBag } from "@/lib/bag";

const NAV = [
  { href: "/tienda", label: "Tienda" },
  { href: "/tienda#capsulas", label: "Colecciones" },
  { href: "/guia-de-tallas", label: "Guía de tallas" },
];

function BagIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className={className}
      aria-hidden
    >
      <path d="M6 8h12l-1 12H7L6 8Z" strokeLinejoin="round" />
      <path d="M9 8V6a3 3 0 0 1 6 0v2" strokeLinecap="round" />
    </svg>
  );
}

export function Header() {
  const pathname = usePathname();
  const { totalItems } = useBag();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  // El contador depende de localStorage: se muestra tras hidratar.
  useEffect(() => setMounted(true), []);
  useEffect(() => setOpen(false), [pathname]);

  const isAdmin = pathname.startsWith("/admin");
  if (isAdmin) return null;

  return (
    <header className="sticky top-0 z-40 border-b border-humo/70 bg-marfil/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="-ml-2 flex h-11 w-11 items-center justify-center text-tinta md:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
              {open ? (
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              )}
            </svg>
          </button>

          <Link
            href="/"
            className="font-serif text-2xl font-semibold tracking-[0.35em] text-tinta"
          >
            EDEN
          </Link>
        </div>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Principal">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-xs font-semibold uppercase tracking-[0.16em] text-tinta/80 transition-colors duration-editorial hover:text-tinta"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/bolsa"
          className="relative -mr-2 flex h-11 w-11 items-center justify-center text-tinta"
          aria-label={`Bolsa, ${mounted ? totalItems : 0} artículos`}
        >
          <BagIcon className="h-6 w-6" />
          {mounted && totalItems > 0 && (
            <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-vino px-1 text-[10px] font-bold text-marfil">
              {totalItems}
            </span>
          )}
        </Link>
      </div>

      {open && (
        <nav
          className="border-t border-humo/70 bg-marfil px-4 py-4 md:hidden"
          aria-label="Principal móvil"
        >
          <ul className="space-y-1">
            {NAV.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block py-3 font-serif text-2xl text-tinta"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/bolsa" className="block py-3 font-serif text-2xl text-tinta">
                Bolsa
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
