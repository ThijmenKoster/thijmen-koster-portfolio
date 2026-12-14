import type { Metadata } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { SiteChrome } from "@/components/SiteChrome";
import { portfolioProfile, projects } from "@/data/portfolio";
import "./globals.css";

const schibsted = Schibsted_Grotesk({
  variable: "--font-schibsted",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const SITE_URL = "https://thijmenkoster.nl";
const IS_PREVIEW = process.env.NEXT_PUBLIC_IS_PREVIEW === "true";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  ...(IS_PREVIEW
    ? {
        robots: {
          index: false,
          follow: false,
          nocache: true,
        },
      }
    : {}),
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
    "Fotografie",
    "Webdesign",
  ],
  authors: [{ name: portfolioProfile.name, url: SITE_URL }],
  creator: portfolioProfile.name,
  alternates: {
    canonical: "/",
    types: {
      "text/markdown": "/llms.txt",
    },
  },
  openGraph: {
    type: "website",
    locale: "nl_NL",
    url: SITE_URL,
    siteName: `${portfolioProfile.name} — Portfolio`,
    title: `${portfolioProfile.name} — Mediavormgeven Portfolio`,
    description: portfolioProfile.bio,
  },
  twitter: {
    card: "summary_large_image",
    title: `${portfolioProfile.name} — Mediavormgeven Portfolio`,
    description: portfolioProfile.bio,
  },
};

const structuredDataJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: portfolioProfile.name,
      url: SITE_URL,
      email: `mailto:${portfolioProfile.email}`,
      jobTitle: portfolioProfile.role,
      description: portfolioProfile.bio,
      knowsAbout: portfolioProfile.disciplines,
      alumniOf: {
        "@type": "EducationalOrganization",
        name: "MBO Mediavormgeven",
      },
      sameAs: ["https://github.com/ThijmenKoster"],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: SITE_URL,
      name: `${portfolioProfile.name} — Mediavormgeven Portfolio`,
      inLanguage: "nl-NL",
      author: { "@id": `${SITE_URL}/#person` },
    },
    {
      "@type": "ItemList",
      name: "Geselecteerd Werk — Thijmen Koster",
      itemListElement: projects.map((project, idx) => ({
        "@type": "ListItem",
        position: idx + 1,
        url: `${SITE_URL}/project/${project.slug}`,
        name: project.title,
      })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="nl" className={`${schibsted.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-bg text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredDataJsonLd),
          }}
        />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
