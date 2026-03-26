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
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Gestión Financiera — Nautom × Quanta",
    description:
      "Plataforma de gestión financiera integral para PyMEs argentinas.",
    url: "https://gestion.nautom.com",
    siteName: "Nautom Gestión",
    type: "website",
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
