import type { Metadata, Viewport } from "next";
import { fontVariables } from "./_styles/fonts";
import "./_styles/globals.css";

const title = "Papermache: open-source research infrastructure";
const description =
  "Real-time collaboration for human and agentic co-authors, a built-in database right beside your draft, and on-demand infrastructure to run your heaviest analysis.";

// Favicons (favicon.ico, icon.svg, apple-icon.png) and the Open Graph
// image (opengraph-image.png, with its .alt.txt) are file conventions in
// app/, and Next adds their tags automatically. The favicons are copied
// from brand/logos/favicon/. icon.svg is the comb mark, which switches its
// navy centre to Gesso in dark mode. The Open Graph image is a capture of
// the hero's mockup, so retake it when that changes.
export const metadata: Metadata = {
  metadataBase: new URL("https://papermache.co"),
  title,
  description,
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Papermache",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
