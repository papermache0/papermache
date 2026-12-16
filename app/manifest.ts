import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Papermache",
    short_name: "Papermache",
    description:
      "Real-time collaboration for human and agentic co-authors, a built-in database right beside your draft, and on-demand infrastructure to run your heaviest analysis.",
    start_url: "/",
    display: "browser",
    background_color: "#F6F5F0",
    theme_color: "#F6F5F0",
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
