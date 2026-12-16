import type { Metadata, Viewport } from "next";
import { fontVariables } from "./_styles/fonts";
import "./_styles/globals.css";

const title = "Papermache: open research, built together";
const description =
  "An open-source research bench. Write papers together, keep data beside the draft, and publish with every contributor on the record.";

// Favicons (favicon.ico, icon.svg, apple-icon.png) and the Open Graph
// image (opengraph-image.png) are file conventions in app/, copied from
// brand/logos/favicon/. Next adds their tags automatically. icon.svg is
// the comb mark, which switches its navy centre to Gesso in dark mode.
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
