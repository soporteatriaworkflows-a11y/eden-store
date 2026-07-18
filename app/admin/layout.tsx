import type { Metadata } from "next";
import Link from "next/link";
import { AdminNav } from "@/components/AdminNav";

export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admin EDEN" },
  robots: { index: false, follow: false },
};

/**
 * Admin — demo visual de Fase 1.
 * Sin autenticación todavía: en Fase 2 se protege con Supabase Magic Link
 * y allow-list ADMIN_EMAILS. Estética funcional (sans, alto contraste),
 * distinta de la tienda editorial a propósito.
 */
export default function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="min-h-dvh bg-white">
      <div className="border-b border-humo bg-tinta px-4 py-2 text-center text-[11px] font-medium uppercase tracking-[0.14em] text-marfil">
        Demo visual — sin autenticación · Fase 2: Magic Link + ADMIN_EMAILS
      </div>
      <header className="border-b border-humo bg-white">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="font-serif text-lg font-semibold tracking-[0.3em] text-tinta">
              EDEN
            </span>
            <span className="rounded-lg border border-humo px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-cacao">
              Admin
            </span>
          </div>
          <Link
            href="/"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-cacao hover:text-tinta"
          >
            Ver tienda →
          </Link>
        </div>
      </header>

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 md:flex-row">
        <AdminNav />
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}
