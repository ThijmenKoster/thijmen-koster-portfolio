import type { Metadata } from "next";
import Link from "next/link";
import { Schibsted_Grotesk } from "next/font/google";
import { portfolioProfile } from "@/data/portfolio";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const SITE_URL = "https://thijmenkoster.nl";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${portfolioProfile.name} — Mediavormgeven Portfolio`,
    template: `%s — ${portfolioProfile.name}`,
  },
  description: portfolioProfile.bio,
  keywords: [
    "Thijmen Koster",
    "Mediavormgeven",
    "Design Portfolio",
    "Grafisch Ontwerp",
    "Merkidentiteit",
    "Packaging",
    "Editorial Design",
    "Webdesign",
  ],
  authors: [{ name: portfolioProfile.name, url: SITE_URL }],
  creator: portfolioProfile.name,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: SITE_URL,
    siteName: `${portfolioProfile.name} — Portfolio`,
    title: `${portfolioProfile.name} — Mediavormgeven Portfolio`,
    description: portfolioProfile.bio,
    images: [
      {
        url: "/projects/bite/poster-1.jpg",
        alt: "Thijmen Koster — Mediavormgeven Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioProfile.name} — Mediavormgeven Portfolio`,
    description: portfolioProfile.bio,
    images: ["/projects/bite/poster-1.jpg"],
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: portfolioProfile.name,
  url: SITE_URL,
  email: `mailto:${portfolioProfile.email}`,
  jobTitle: portfolioProfile.role,
  description: portfolioProfile.bio,
  knowsAbout: portfolioProfile.disciplines,
  sameAs: ["https://github.com/ThijmenKoster"],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl" className={`${schibsted.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-bg text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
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
      </body>
    </html>
  );
}
