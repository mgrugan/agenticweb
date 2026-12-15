import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Manrope, Space_Grotesk } from "next/font/google";
import type { ReactNode } from "react";
import "@/styles/globals.css";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const geistMono = Geist_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-geist-mono", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], weight: ["200", "300", "400", "500", "600"], variable: "--font-manrope", display: "swap" });
const grotesk = Space_Grotesk({ subsets: ["latin"], weight: ["500"], variable: "--font-grotesk", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Tesseract", template: "%s · Tesseract" },
  description: "A web that can act. Tesseract builds the foundation of Web4: websites mapped and tested so AI agents can act on them.",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} ${manrope.variable} ${grotesk.variable} dark`} suppressHydrationWarning>
      <body>
        {children}
      </body>
    </html>
  );
}
