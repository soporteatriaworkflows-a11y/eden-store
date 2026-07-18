import type { Config } from "tailwindcss";

/**
 * Tokens EDEN — docs/06_BRAND_SYSTEM.md ("Paleta final").
 * Proporción: 65% Obsidiana/Marfil, 25% fotografía, 8% Cacao/Vino, 2% Oro.
 * El oro es joya, no pintura de pared.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidiana: "#120E0D",
        marfil: "#F7F2EC",
        tinta: "#1B1716",
        oro: "#C99A62",
        vino: "#6F1F35",
        cacao: "#5A4137",
        humo: "#D7C9BE",
        senal: "#B84747",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-manrope)", "system-ui", "sans-serif"],
      },
      aspectRatio: {
        product: "4 / 5",
      },
      transitionDuration: {
        editorial: "220ms",
      },
    },
  },
  plugins: [],
};

export default config;
