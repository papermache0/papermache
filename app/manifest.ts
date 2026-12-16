import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Papermache",
    short_name: "Papermache",
    description:
      "An open-source research bench. Write papers together, keep data beside the draft, and publish with every contributor on the record.",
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
