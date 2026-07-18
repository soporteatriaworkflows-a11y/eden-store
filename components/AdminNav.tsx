"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const ITEMS = [
  { href: "/admin", label: "Resumen" },
  { href: "/admin/productos", label: "Productos" },
  { href: "/admin/inventario", label: "Inventario" },
  { href: "/admin/pedidos", label: "Pedidos" },
];

export function AdminNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Secciones de administración"
      className="flex gap-1 overflow-x-auto md:w-44 md:flex-none md:flex-col"
    >
      {ITEMS.map((item) => {
        const active =
          item.href === "/admin"
            ? pathname === "/admin"
            : pathname.startsWith(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap rounded-xl px-3 py-2.5 text-sm font-medium transition-colors duration-editorial ${
              active
                ? "bg-tinta text-marfil"
                : "text-cacao hover:bg-marfil hover:text-tinta"
            }`}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
