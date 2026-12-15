import { Instrument_Sans } from "next/font/google";

/*
 * The brand's sans from Google Fonts. Next downloads it at build time and
 * serves it from this site, so browsers never contact Google.
 *
 * To change it, swap the import and keep the variable name: the brand
 * tokens read --font-brand-sans. The mono is Menlo, a system font, so
 * nothing loads for it: the tokens name it directly, with fallbacks for
 * systems that don't have it.
 */

const sans = Instrument_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-brand-sans",
  display: "swap",
});

/** Class names that define the font variables. Put them on <html>. */
export const fontVariables = sans.variable;
