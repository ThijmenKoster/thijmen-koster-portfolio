import type { Metadata } from "next";
import Link from "next/link";
import { portfolioProfile, projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Over Thijmen Koster",
  description:
    "Over Thijmen Koster — student Mediavormgeven in Nederland. Specialisaties: merkidentiteit, verpakkingen (dielines), editorial design, stadsfotografie (Lightroom), video-editing/motion en webdesign.",
  alternates: {
    canonical: "/over",
  },
  openGraph: {
    type: "profile",
    locale: "nl_NL",
    url: "https://thijmenkoster.nl/over",
    title: "Over Thijmen Koster — Mediavormgeven",
    description: portfolioProfile.bio,
  },
};

const faqs = [
  {
    q: "Wat maak ik precies?",
    a: "Ik volg de opleiding MBO Mediavormgeven en ontwerp merkidentiteiten, logo's, drukklare verpakkings-dielines (zoals BITE.), redactionele magazines (HYGGE), fotoboeken met eigen locatiefotografie (Drachten in Beeld), korte promovideo's met UI-overlays (MoveFit) en moderne websites (zoals MedHemScience).",
  },
  {
    q: "Met welke tools en technieken werk ik?",
    a: "Voor grafisch ontwerp, drukwerk en fotografie gebruik ik Adobe Illustrator, InDesign, Photoshop, Lightroom en Figma. Voor video en motion werk ik in Premiere Pro en After Effects, en voor webprojecten bouw ik met Next.js, Tailwind CSS, Vercel en Cloudflare.",
  },
  {
    q: "Ben ik beschikbaar voor een stage of ontwerpopdracht?",
    a: "Ja — ik sta open voor een leerzame stageplaats bij een ontwerp- of mediabureau en voor losse ontwerp- of webopdrachten. Mailen kan direct via hallo@thijmenkoster.nl.",
  },
];

const profilePageJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfilePage",
      url: "https://thijmenkoster.nl/over",
      name: "Over Thijmen Koster — Mediavormgeven",
      inLanguage: "nl-NL",
      mainEntity: {
        "@type": "Person",
        "@id": "https://thijmenkoster.nl/#person",
        name: portfolioProfile.name,
        url: "https://thijmenkoster.nl",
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
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ],
};

export default function OverPage() {
  return (
    <main className="mx-auto max-w-[1400px] px-6 pb-24 pt-12 md:px-14 md:pt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd) }}
      />

      <div className="mb-14">
        <Link
          href="/"
          className="text-[14px] text-ink-muted transition-colors hover:text-ink"
        >
          ← Terug naar overzicht
        </Link>
      </div>

      <section className="grid grid-cols-1 gap-12 border-b border-line pb-20 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <p className="text-[12px] uppercase tracking-[0.14em] text-ink-muted">
            Over mij
          </p>
          <h1 className="mt-4 text-4xl font-medium leading-[1.06] tracking-[-0.035em] text-ink sm:text-6xl">
            Rustige vormgeving die werkt op print, verpakking en scherm.
          </h1>
          <p className="mt-8 max-w-2xl text-[18px] leading-[1.6] text-ink/90">
            Ik ben Thijmen Koster, student MBO Mediavormgeven in Nederland. Ik
            werk het liefst aan projecten waarin strategie, typografie en
            uitvoering samenkomen — van eerste potloodschets tot drukklaar
            bestand of live website.
          </p>
          <p className="mt-5 max-w-2xl text-[15px] leading-[1.7] text-ink-muted">
            Of het nu gaat om een gevectoriseerd logo in Illustrator, een
            verpakkings-dieline voor een metalen schuifblikje, een redactioneel
            magazine of fotoboek in InDesign met eigen foto&apos;s uit Lightroom, een
            strakke promovideo of een snelle website met Next.js: ik let op de
            verhoudingen en details die een ontwerp als één geheel laten voelen.
          </p>
        </div>

        <dl className="grid grid-cols-2 gap-6 self-start border-t border-line pt-6 text-[14px] lg:col-span-4 lg:col-start-9 lg:border-t-0 lg:pt-8">
          <div>
            <dt className="text-[12px] uppercase tracking-[0.12em] text-ink-muted">
              Opleiding
            </dt>
            <dd className="mt-1 text-ink">MBO Mediavormgeven</dd>
          </div>
          <div>
            <dt className="text-[12px] uppercase tracking-[0.12em] text-ink-muted">
              Locatie
            </dt>
            <dd className="mt-1 text-ink">{portfolioProfile.location}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-[12px] uppercase tracking-[0.12em] text-ink-muted">
              Beschikbaarheid
            </dt>
            <dd className="mt-1 text-ink">
              Beschikbaar voor stage en ontwerpopdrachten
            </dd>
          </div>
          <div className="col-span-2">
            <dt className="text-[12px] uppercase tracking-[0.12em] text-ink-muted">
              Contact
            </dt>
            <dd className="mt-1">
              <a
                href={`mailto:${portfolioProfile.email}`}
                className="text-ink underline decoration-line underline-offset-4 hover:decoration-ink"
              >
                {portfolioProfile.email}
              </a>
            </dd>
          </div>
        </dl>
      </section>

      {/* Disciplines, Tools & Opleiding */}
      <section className="grid grid-cols-1 gap-16 border-b border-line py-20 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <h2 className="text-[14px] font-medium text-ink">
            Disciplines &amp; Tools
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:col-span-8">
          <div>
            <h3 className="text-[13px] text-ink-muted">Specialisaties</h3>
            <ul className="mt-4 space-y-2.5 text-[15px] text-ink">
              {portfolioProfile.disciplines.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[13px] text-ink-muted">Software &amp; Stack</h3>
            <p className="mt-4 text-[15px] leading-relaxed text-ink">
              {portfolioProfile.tools.join(" · ")}
            </p>

            <h3 className="mt-10 text-[13px] text-ink-muted">Traject</h3>
            <div className="mt-4 space-y-6">
              {portfolioProfile.education.map((edu) => (
                <div key={edu.title}>
                  <p className="text-[12px] text-ink-muted">{edu.period}</p>
                  <p className="mt-0.5 text-[15px] font-medium text-ink">
                    {edu.title}
                  </p>
                  <p className="mt-1 text-[14px] text-ink-muted">
                    {edu.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Direct links to all case studies */}
      <section className="border-b border-line py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[14px] font-medium text-ink">
              Geselecteerde Projecten
            </h2>
          </div>

          <div className="divide-y divide-line border-y border-line lg:col-span-8">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/project/${project.slug}`}
                className="group flex flex-col justify-between gap-2 py-5 transition-opacity hover:opacity-65 sm:flex-row sm:items-baseline"
              >
                <span className="text-[17px] font-medium text-ink">
                  {project.title}
                </span>
                <span className="text-[13px] text-ink-muted">
                  {project.projectType} · {project.category} · {project.year} →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Veelgestelde vragen (for humans & AI search) */}
      <section className="pt-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="text-[14px] font-medium text-ink">
              Veelgestelde vragen
            </h2>
          </div>

          <dl className="divide-y divide-line border-y border-line lg:col-span-8">
            {faqs.map((item) => (
              <div key={item.q} className="py-6">
                <dt className="text-[16px] font-medium text-ink">{item.q}</dt>
                <dd className="mt-2.5 text-[15px] leading-[1.65] text-ink-muted">
                  {item.a}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
