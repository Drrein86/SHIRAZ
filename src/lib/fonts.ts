import {
  Playfair_Display,
  Cormorant_Garamond,
  Inter,
  Frank_Ruhl_Libre,
  Heebo,
} from "next/font/google";

export const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-cormorant",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// Hebrew serif for display headings (glyph fallback after Playfair/Cormorant)
export const frank = Frank_Ruhl_Libre({
  subsets: ["hebrew", "latin"],
  variable: "--font-frank",
  display: "swap",
});

// Hebrew sans for body copy (glyph fallback after Inter)
export const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  variable: "--font-heebo",
  display: "swap",
});

export const fontVariables = [
  playfair.variable,
  cormorant.variable,
  inter.variable,
  frank.variable,
  heebo.variable,
].join(" ");
