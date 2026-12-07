import type { Metadata } from "next";
import Link from "next/link";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { portfolioProfile } from "@/data/portfolio";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  title: `${portfolioProfile.name} — Design Portfolio`,
  description: portfolioProfile.bio,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="nl"
      className={`${instrumentSerif.variable} ${jakartaSans.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <header className="sticky top-0 z-40 border-b border-rule bg-paper/90 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-[1360px] items-center justify-between px-6 md:px-12">
            <Link
              href="/"
              className="group inline-flex items-baseline gap-3 text-sm tracking-tight"
            >
              <span className="font-medium text-ink transition-colors group-hover:text-accent">
                {portfolioProfile.name}
              </span>
              <span className="hidden font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted sm:inline">
                / Portfolio
              </span>
            </Link>

            <nav
              aria-label="Hoofdnavigatie"
              className="flex items-center gap-6 text-xs font-mono uppercase tracking-[0.12em] text-ink-muted md:gap-8"
            >
              <Link
                href="/#werk"
                className="transition-colors hover:text-ink"
              >
                Werk
              </Link>
              <Link
                href="/#over"
                className="transition-colors hover:text-ink"
              >
                Over
              </Link>
              <Link
                href="/#contact"
                className="transition-colors hover:text-ink"
              >
                Contact
              </Link>
            </nav>
          </div>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="border-t border-rule">
          <div className="mx-auto flex max-w-[1360px] flex-col gap-4 px-6 py-8 text-xs text-ink-muted sm:flex-row sm:items-center sm:justify-between md:px-12">
            <p className="font-mono uppercase tracking-[0.12em]">
              © 2026 {portfolioProfile.name} — {portfolioProfile.school}
            </p>
            <p className="font-mono uppercase tracking-[0.12em]">
              Geselecteerd Werk &amp; Archief
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
