"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { portfolioProfile } from "@/data/portfolio";

export function SiteChrome({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isV2 = pathname === "/v2" || pathname.startsWith("/v2/");

  if (isV2) {
    return <>{children}</>;
  }

  return (
    <>
      <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-6 md:px-14">
          <Link
            href="/"
            className="text-[15px] font-medium tracking-[-0.015em] text-ink transition-opacity hover:opacity-60"
          >
            {portfolioProfile.name}
          </Link>

          <nav
            aria-label="Hoofdnavigatie"
            className="flex items-center gap-7 text-[14px] text-ink-muted md:gap-10"
          >
            <Link href="/#werk" className="transition-colors hover:text-ink">
              Werk
            </Link>
            <Link href="/#over" className="transition-colors hover:text-ink">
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

      <footer className="mt-24 border-t border-line">
        <div className="mx-auto flex max-w-[1400px] flex-col gap-3 px-6 py-8 text-[13px] text-ink-muted sm:flex-row sm:items-center sm:justify-between md:px-14">
          <p>© 2026 {portfolioProfile.name}</p>
          <p>{portfolioProfile.role}</p>
        </div>
      </footer>
    </>
  );
}
