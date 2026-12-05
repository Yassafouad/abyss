import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, IBM_Plex_Mono, Manrope } from "next/font/google";
import "./globals.css";
import { AppProviders } from "@/components/providers/AppProviders";

const display = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "ABYSS — Life at Every Depth",
    template: "%s — ABYSS",
  },
  description:
    "Descend through the five depth zones of the ocean with real photographs and published marine science. Discover species, explore the science and test your knowledge.",
  keywords: [
    "ocean exploration",
    "marine biology",
    "deep sea animals",
    "deep sea",
    "ocean zones",
    "marine science",
  ],
  authors: [{ name: "ABYSS" }],
  openGraph: {
    title: "ABYSS — Life at Every Depth",
    description:
      "An immersive underwater exploration and marine science experience.",
    type: "website",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#02070b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} ${mono.variable}`}
    >
      <body>
        <a
          href="#main-content"
          className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full border border-aqua/40 bg-ink px-5 py-3 font-mono text-xs uppercase tracking-widest text-foam transition-transform focus:translate-y-0"
        >
          Skip to content
        </a>
        <AppProviders>{children}</AppProviders>
        <div className="grain-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
