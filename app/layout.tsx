import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ToastProvider } from "@/components/ui/Toast";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000"),
  applicationName: "ZKR ExamPrep",
  title: "ZKR ExamPrep — Precision Document-to-Exam Learning Platform",
  description:
    "Transform educational documents, PDFs, and exam papers into verified, interactive learning experiences with deterministic scoring, SM-2 flashcards, and AI explanations.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "16x16 32x32 48x48" },
      { url: "/icons/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/icons/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/icons/favicon-48x48.png", sizes: "48x48", type: "image/png" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },
  openGraph: {
    title: "ZKR ExamPrep — Alpine Atelier",
    description:
      "Turn raw exam papers into verified mastery with offline OCR, 4-level verification, and SM-2 spaced repetition.",
    type: "website",
    images: [
      {
        url: "/hero/hero.jpg",
        width: 1920,
        height: 1080,
        alt: "ZKR ExamPrep Alpine Atelier",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ZKR ExamPrep — Alpine Atelier",
    description:
      "Turn raw exam papers into verified mastery with offline OCR, 4-level verification, and SM-2 spaced repetition.",
    images: ["/hero/hero.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#090e1a" },
    { media: "(prefers-color-scheme: light)", color: "#f4f6fa" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning>
      <body>
        <ToastProvider>{children}</ToastProvider>
      </body>
    </html>
  );
}
