import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import { BagProvider } from "@/lib/bag";
import { PhaseBanner } from "@/components/PhaseBanner";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  title: {
    default: "EDEN — Lencería editorial desde Cali",
    template: "%s · EDEN",
  },
  description:
    "EDEN — para vestir lo que eliges sentir. Colecciones de lencería en Obsidiana, Granate, Rubí y Marfil. Envíos desde Cali. (Fase 1: vista previa, inventario pendiente).",
  icons: { icon: "/brand/eden-avatar.png" },
  robots: { index: false, follow: false }, // Fase 1: vista previa, no indexar.
};

export const viewport: Viewport = {
  themeColor: "#120E0D",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-CO" className={`${cormorant.variable} ${manrope.variable}`}>
      <body className="flex min-h-dvh flex-col">
        <BagProvider>
          <PhaseBanner />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </BagProvider>
      </body>
    </html>
  );
}
