import Link from "next/link";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { portfolioProfile, projects } from "@/data/portfolio";

export default function HomePage() {
  return (
    <main>
      {/* Editorial Hero */}
      <section className="border-b border-rule">
        <div className="mx-auto max-w-[1360px] px-6 pb-20 pt-16 md:px-12 md:pb-28 md:pt-24">
          <div className="animate-fade-up flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
            <span className="inline-flex items-center gap-2.5">
              <span className="h-2 w-2 rounded-full bg-accent" />
              {portfolioProfile.school}
            </span>
            <span>{portfolioProfile.availability}</span>
          </div>

          <h1 className="animate-fade-up mt-10 max-w-5xl font-serif text-5xl leading-[1.03] tracking-tight text-ink sm:text-7xl lg:text-[5.5rem]">
            {portfolioProfile.headline}
          </h1>

          <div className="animate-fade-up-delay mt-14 grid grid-cols-1 gap-10 border-t border-rule pt-8 md:grid-cols-12">
            <div className="md:col-span-4">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                {portfolioProfile.role}
              </p>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                {portfolioProfile.location}
              </p>
            </div>

            <div className="md:col-span-5">
              <p className="text-base leading-relaxed text-ink/90">
                {portfolioProfile.bio}
              </p>
            </div>

            <div className="flex items-start md:col-span-3 md:justify-end">
              <Link
                href="#werk"
                className="inline-flex items-center gap-3 border border-ink px-5 py-3 font-mono text-xs uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-paper"
              >
                Bekijk werk
                <span aria-hidden="true">↓</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Work */}
      <PortfolioGallery projects={projects} />

      {/* Over & Opleiding */}
      <section id="over" className="border-t border-rule bg-paper-elevated/60">
        <div className="mx-auto max-w-[1360px] px-6 py-20 md:px-12 md:py-28">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                Over &amp; Opleiding
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-tight text-ink md:text-5xl">
                Onderzoekend, nauwkeurig en altijd met oog voor detail.
              </h2>
              <p className="mt-6 max-w-md text-sm leading-relaxed text-ink-muted">
                Tijdens mijn designopleiding combineer ik grafische basisprincipes
                — typografie, kleur en raster — met interactieve digitale
                concepten. Ik werk graag van eerste schets tot afgewerkt
                eindproduct.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:col-span-7">
              <div>
                <h3 className="border-b border-rule pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  Disciplines
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-ink">
                  {portfolioProfile.disciplines.map((item) => (
                    <li key={item} className="flex items-center justify-between">
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <h3 className="mt-10 border-b border-rule pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  Tools
                </h3>
                <div className="mt-4 flex flex-wrap gap-2">
                  {portfolioProfile.tools.map((tool) => (
                    <span
                      key={tool}
                      className="border border-rule bg-paper px-3 py-1 font-mono text-[11px] text-ink-muted"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="border-b border-rule pb-3 font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                  Opleiding
                </h3>
                <div className="mt-4 space-y-6">
                  {portfolioProfile.education.map((edu) => (
                    <div key={edu.title}>
                      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                        {edu.period}
                      </p>
                      <p className="mt-1 font-medium text-ink">{edu.title}</p>
                      <p className="text-xs text-ink-muted">{edu.place}</p>
                      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                        {edu.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-rule">
        <div className="mx-auto max-w-[1360px] px-6 py-20 md:px-12 md:py-28">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
                Contact
              </p>
              <h2 className="mt-3 font-serif text-4xl leading-tight text-ink sm:text-6xl">
                Samenwerken, stage of kennismaken?
              </h2>
              <a
                href={`mailto:${portfolioProfile.email}`}
                className="mt-6 inline-block border-b border-ink pb-1 font-serif text-2xl italic text-ink transition-colors hover:border-accent hover:text-accent sm:text-4xl"
              >
                {portfolioProfile.email}
              </a>
            </div>

            <div className="md:col-span-4 md:text-right">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
                Socials
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
                {portfolioProfile.socials.map((social) => (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noreferrer"
                      className="font-mono text-xs uppercase tracking-[0.12em] text-ink transition-colors hover:text-accent"
                    >
                      {social.label} ↗
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
