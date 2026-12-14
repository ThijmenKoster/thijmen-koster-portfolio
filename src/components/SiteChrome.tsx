"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, type ReactNode } from "react";
import { portfolioProfile } from "@/data/portfolio";

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [copiedEmail, setCopiedEmail] = useState(false);

  if (isHome) {
    return <>{children}</>;
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioProfile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${portfolioProfile.email}`;
    }
  };

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-bg text-ink">
      <header className="sticky top-0 z-40 border-b border-line bg-bg/95 backdrop-blur-md">
        <div className="mx-auto flex h-[72px] max-w-[1380px] items-center justify-between gap-2 px-5 sm:px-6 md:px-12">
          <Link
            href="/"
            className="shrink-0 whitespace-nowrap text-[14px] font-semibold uppercase tracking-[0.06em] text-ink transition-opacity hover:opacity-65 sm:text-[15px]"
          >
            {portfolioProfile.name}
          </Link>

          <nav
            aria-label="Hoofdnavigatie"
            className="hidden items-center gap-8 text-[14px] text-ink-muted md:flex"
          >
            <Link href="/#werk" className="transition-colors hover:text-ink">
              Werk
            </Link>
            <Link
              href="/#disciplines"
              className="transition-colors hover:text-ink"
            >
              Disciplines
            </Link>
            <Link href="/#aanpak" className="transition-colors hover:text-ink">
              Aanpak
            </Link>
            <Link
              href="/over"
              className={`transition-colors hover:text-ink ${
                pathname === "/over" ? "font-medium text-ink" : ""
              }`}
            >
              Over
            </Link>
            <Link href="/#contact" className="transition-colors hover:text-ink">
              Contact
            </Link>
          </nav>

          <div className="flex shrink-0 items-center gap-3 sm:gap-4">
            <Link
              href="/#werk"
              className="whitespace-nowrap text-[13px] font-medium text-ink-muted md:hidden"
            >
              Werk
            </Link>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="group inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border border-ink/30 py-1 pl-3 pr-1 text-[12px] font-medium text-ink transition-colors hover:border-ink sm:gap-3 sm:py-1.5 sm:pl-4 sm:pr-1.5 sm:text-[13px]"
            >
              <span>{copiedEmail ? "Gekopieerd ✓" : "Mail mij"}</span>
              <span className="inline-flex h-6 w-6 items-center justify-center bg-ink text-[12px] text-bg transition-transform group-hover:translate-x-0.5 sm:h-7 sm:w-7 sm:text-[13px]">
                →
              </span>
            </button>
          </div>
        </div>
      </header>

      <div className="flex-1">{children}</div>

      <footer className="mt-20 border-t border-line pb-12 pt-20 md:pt-28">
        <div className="mx-auto max-w-[1380px] px-6 md:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="mb-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-ink-muted">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
                Contact
              </p>
              <h2 className="text-3xl font-medium leading-[1.06] tracking-[-0.035em] sm:text-5xl">
                Stage, opdracht of gewoon kennismaken?
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end">
              <a
                href={`mailto:${portfolioProfile.email}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleCopyEmail();
                }}
                className="group inline-flex items-center gap-3 bg-ink py-3 pl-5 pr-3 text-[14px] font-medium text-bg"
              >
                <span>
                  {copiedEmail
                    ? "E-mail gekopieerd ✓"
                    : portfolioProfile.email}
                </span>
                <span className="inline-flex h-7 w-7 items-center justify-center bg-bg text-ink">
                  ↗
                </span>
              </a>
            </div>
          </div>

          <div className="mt-16 overflow-hidden border-t border-line pt-8">
            <p className="select-none whitespace-nowrap text-center text-[clamp(1.85rem,8.3vw,132px)] font-semibold uppercase leading-[0.88] tracking-[-0.055em]">
              THIJMEN KOSTER
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-[12px] uppercase tracking-[0.1em] text-ink-muted sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 {portfolioProfile.name} — Mediavormgeven</span>
            <span>thijmenkoster.nl · Nederland</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
