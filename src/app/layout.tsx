import type { Metadata } from "next";
import { Outfit, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { SmoothScroll } from "@/components/smooth-scroll";

const fontSans = Outfit({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  display: "swap",
});

const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NicheStore | Accesorios Tech Premium",
    template: "%s | NicheStore",
  },
  description:
    "Tienda de accesorios tecnológicos premium para desarrolladores y entusiastas. Teclados mecánicos, mousepads y más.",
  keywords: [
    "teclados mecánicos",
    "accesorios tech",
    "mousepads",
    "setup desarrollador",
    "escritorio minimalista",
  ],
  authors: [{ name: "NicheStore" }],
  creator: "NicheStore",
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://nichestore.dev",
    siteName: "NicheStore",
    title: "NicheStore | Accesorios Tech Premium",
    description:
      "Tienda de accesorios tecnológicos premium para desarrolladores y entusiastas.",
  },
  twitter: {
    card: "summary_large_image",
    title: "NicheStore | Accesorios Tech Premium",
    description:
      "Tienda de accesorios tecnológicos premium para desarrolladores y entusiastas.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning>
      <body
        className={cn(
          "min-h-screen bg-background font-sans antialiased",
          fontSans.variable,
          fontMono.variable
        )}
      >
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

