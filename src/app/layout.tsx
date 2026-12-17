import type { Metadata } from "next";
import localFont from "next/font/local";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import "./globals.css";

// Self-hosted Geist (SIL OFL) — no Google Fonts fetch at build or runtime.
const geistSans = localFont({
  src: [
    { path: "./fonts/geist-latin.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/geist-latin-ext.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-geist-sans",
  display: "swap",
  fallback: ["Arial", "Helvetica", "sans-serif"],
});

const geistMono = localFont({
  src: [
    { path: "./fonts/geist-mono-latin.woff2", weight: "100 900", style: "normal" },
    { path: "./fonts/geist-mono-latin-ext.woff2", weight: "100 900", style: "normal" },
  ],
  variable: "--font-geist-mono",
  display: "swap",
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

export const metadata: Metadata = {
  title: "Logic Unite Limited — Digital Products & Technology Services",
  description:
    "Logic Unite Limited is a design and engineering partner for scale-ups and enterprise products.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="font-sans bg-background text-foreground min-h-full flex flex-col antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-[48px] focus:left-4 focus:z-[1001] focus:rounded-full focus:bg-card focus:px-[18px] focus:py-[10px] focus:text-[13px] focus:font-bold"
        >
          Skip to content
        </a>
        <Navbar />
        <div id="main" className="flex min-h-full flex-1 flex-col">
          {children}
        </div>
        <Footer />
      </body>
    </html>
  );
}
