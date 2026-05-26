import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Technonext Technologies",
    short_name: "Technonext",
    description: "Enterprise logistics technology, freight software, AI, and custom software development.",
    start_url: "/",
    display: "standalone",
    background_color: "#F5F7FA",
    theme_color: "#072B5F",
    icons: [
      {
        src: "/images/brand/technonext-logo-primary.png",
        sizes: "512x512",
        type: "image/png"
      }
    ]
  };
}
