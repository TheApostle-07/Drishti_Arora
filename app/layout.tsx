import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, Playfair_Display } from "next/font/google";
import React from "react";

// Elegant, high-clarity typography (system-safe fallbacks)
const inter = Inter({ subsets: ["latin"], display: "swap", variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-jakarta",
});
const playfair = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
});

export const metadata: Metadata = {
  title: {
    default: "Drishti Arora · Confidence & Self-Worth Coach",
    template: "%s · Drishti Arora",
  },
  description: "Confidence and self-worth coaching for working women to speak up, set boundaries, and own every room.",
  icons: { icon: "/icon.svg" },
  openGraph: {
    title: "Drishti Arora · Confidence & Self-Worth Coach",
    description: "Confidence, boundaries, and calm presence for working women.",
    url: "/",
    siteName: "Drishti Arora",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Drishti Arora" }],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Drishti Arora · Confidence & Self-Worth Coach",
    description: "For working women ready to shift from overthinking to calm presence.",
    images: ["/og.png"],
  },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f7f1ec" },
    { media: "(prefers-color-scheme: dark)", color: "#1f1617" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={[inter.variable, jakarta.variable, playfair.variable, "h-full scroll-smooth"].join(" ")}
      suppressHydrationWarning
    >
      <body className="relative isolate min-h-dvh bg-[rgb(var(--bg))] text-[rgb(var(--fg))] antialiased selection:bg-[#f9a8d422] selection:text-[#2f1d1d]">
        {/* ===== Ambient, layered background (elegant + performant) ===== */}
        <div aria-hidden className="force-motion pointer-events-none absolute inset-0 z-0 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(1200px_640px_at_50%_-10%,rgba(249,213,224,0.45),transparent_65%)]" />
          <div className="absolute inset-0 opacity-80 bg-[conic-gradient(from_220deg_at_60%_40%,rgba(255,255,255,0.35),transparent_35%,rgba(234,94,123,0.12),transparent_70%)]" />
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "linear-gradient(rgba(90,70,70,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(90,70,70,0.06) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage: "radial-gradient(900px 520px at 50% 22%, rgba(0,0,0,0.85), transparent 70%)",
              WebkitMaskImage: "radial-gradient(900px 520px at 50% 22%, rgba(0,0,0,0.85), transparent 70%)",
            }}
          />
          <div
            className="absolute inset-0 opacity-40"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='64' height='64' viewBox='0 0 64 64'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='4' stitchTiles='stitch'/><feColorMatrix type='saturate' values='0'/><feComponentTransfer><feFuncA type='linear' slope='0.05'/></feComponentTransfer></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>\")",
              mixBlendMode: "soft-light",
            }}
          />
          <div
            className="absolute inset-0"
            style={{ background: "radial-gradient(1200px 600px at 50% 115%, rgba(0,0,0,0.08), transparent 70%)" }}
          />
          <div
            className="float-1 absolute left-[-12%] top-[12%] h-[520px] w-[520px] rounded-full blur-[120px]"
            style={{ backgroundColor: "rgba(234,94,123,0.16)" }}
          />
          <div
            className="float-2 absolute right-[-10%] top-[38%] h-[460px] w-[460px] rounded-full blur-[120px]"
            style={{ backgroundColor: "rgba(249,213,224,0.18)" }}
          />
          <div
            className="absolute bottom-[-8%] left-[8%] h-[380px] w-[380px] rounded-full blur-[110px]"
            style={{ backgroundColor: "rgba(255,182,193,0.2)", animation: "float2 30s ease-in-out infinite reverse", willChange: "transform" }}
          />
        </div>

        {/* Skip link for keyboard users */}
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-3 focus:py-2 focus:text-sm focus:shadow"
        >
          Skip to content
        </a>

        {/* Main content */}
        <main id="content" className="relative z-10">
          {children}
        </main>

        {/* Minimal footer placeholder (optional) */}
        {/* <footer className="mt-16 border-t border-black/10 py-6 text-center text-sm text-black/60">
          © {new Date().getFullYear()} Seven-Figure Landing
        </footer> */}
      </body>
    </html>
  );
}
