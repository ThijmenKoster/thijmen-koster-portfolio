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
