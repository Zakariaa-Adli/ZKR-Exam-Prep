import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "ZKR ExamPrep — Alpine Atelier",
    short_name: "ZKR ExamPrep",
    description:
      "Transform educational PDFs, scanned documents, and exam papers into verified interactive exams and SM-2 flashcards.",
    start_url: "/",
    display: "standalone",
    background_color: "#090e1a",
    theme_color: "#090e1a",
    icons: [
      {
        src: "/icons/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
  };
}
