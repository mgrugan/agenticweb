import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Internet Action Engine",
  description: "Turns websites and APIs into tested actions that AI agents can run.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <Link href="/" className="brand">
            Internet Action Engine
          </Link>
          <nav>
            <Link href="/">Overview</Link>
            <Link href="/actions">Actions</Link>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  );
}
