import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/cms";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.namaSekolah,
    short_name: siteConfig.namaPendek,
    description: siteConfig.deskripsiSingkat,
    start_url: "/",
    display: "standalone",
    background_color: "#FAFAF9",
    theme_color: "#047857",
    icons: [
      {
        src: "/logo.png",
        sizes: "250x250",
        type: "image/png",
      },
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
