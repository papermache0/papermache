import { Instrument_Sans, JetBrains_Mono } from "next/font/google";

/*
 * Brand fonts from Google Fonts. Next downloads them at build time and
 * serves them from this site, so browsers never contact Google.
 *
 * To change a font, swap the import and keep the variable name: the brand
 * tokens read --font-brand-sans and --font-brand-mono.
 */

const sans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-brand-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-brand-mono",
  display: "swap",
});

/** Class names that define the font variables. Put them on <html>. */
export const fontVariables = `${sans.variable} ${mono.variable}`;
