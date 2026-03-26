import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://gestion.nautom.com"),
  title: "Gestión Financiera — Nautom × Quanta",
  description:
    "Plataforma de gestión financiera integral para PyMEs argentinas con contabilidad de partida doble, flujo de fondos, conciliación bancaria y reportes ejecutivos.",
  icons: {
    icon: [
      { url: "/favicon.svg", sizes: "32x32", type: "image/svg+xml" },
      { url: "/favicon-512.svg", sizes: "512x512", type: "image/svg+xml" },
    ],
    apple: "/favicon-512.svg",
  },
  openGraph: {
    title: "Gestión Financiera — Nautom × Quanta",
    description:
      "Plataforma de gestión financiera integral para PyMEs argentinas.",
    url: "https://gestion.nautom.com",
    siteName: "Nautom Gestión",
    type: "website",
    images: [
      {
        url: "/api/og",
        width: 1200,
        height: 630,
        alt: "Gestión Financiera — Nautom × Quanta",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Gestión Financiera — Nautom × Quanta",
    description:
      "Plataforma de gestión financiera integral para PyMEs argentinas.",
    images: ["/api/og"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
