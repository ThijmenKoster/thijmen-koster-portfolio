import { PortfolioGallery } from "@/components/PortfolioGallery";
import { portfolioProfile, projects } from "@/data/portfolio";

export default function HomePage() {
  return (
    <main>
      {/* Opening Statement — pure typography & generous whitespace */}
      <section className="mx-auto max-w-[1400px] px-6 pb-20 pt-20 md:px-14 md:pb-32 md:pt-32">
        <div className="max-w-4xl">
          <h1 className="text-4xl font-medium leading-[1.06] tracking-[-0.035em] text-ink sm:text-6xl lg:text-[4.25rem]">
            {portfolioProfile.headline}
          </h1>
          <p className="mt-8 max-w-xl text-[16px] leading-[1.6] text-ink-muted sm:text-[17px]">
            {portfolioProfile.bio}
          </p>
        </div>
      </section>

      {/* Selected Work */}
      <PortfolioGallery projects={projects} />

      {/* Over & Opleiding */}
      <section id="over" className="border-t border-line">
        <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-14 md:py-36">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-[14px] font-medium text-ink">Over</h2>
            </div>

            <div className="grid grid-cols-1 gap-14 sm:grid-cols-2 lg:col-span-8">
              <div>
                <h3 className="text-[13px] text-ink-muted">Disciplines</h3>
                <ul className="mt-4 space-y-2 text-[15px] text-ink">
                  {portfolioProfile.disciplines.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <h3 className="mt-12 text-[13px] text-ink-muted">Tools</h3>
                <p className="mt-4 text-[15px] leading-relaxed text-ink">
                  {portfolioProfile.tools.join(" · ")}
                </p>
              </div>

              <div>
                <h3 className="text-[13px] text-ink-muted">Opleiding</h3>
                <div className="mt-4 space-y-8">
                  {portfolioProfile.education.map((edu) => (
                    <div key={edu.title}>
                      <p className="text-[13px] text-ink-muted">{edu.period}</p>
                      <p className="mt-1 text-[15px] font-medium text-ink">
                        {edu.title}
                      </p>
                      <p className="mt-1.5 text-[14px] leading-relaxed text-ink-muted">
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
      <section id="contact" className="border-t border-line">
        <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-14 md:py-32">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-baseline">
            <div className="lg:col-span-4">
              <h2 className="text-[14px] font-medium text-ink">Contact</h2>
            </div>

            <div className="lg:col-span-8">
              <p className="max-w-lg text-[16px] leading-relaxed text-ink-muted">
                Beschikbaar voor een stageplaats of een ontwerpproject. Stuur
                gerust een bericht.
              </p>

              <a
                href={`mailto:${portfolioProfile.email}`}
                className="mt-6 inline-block text-2xl font-medium tracking-[-0.025em] text-ink underline decoration-line underline-offset-8 transition-colors hover:decoration-ink sm:text-4xl"
              >
                {portfolioProfile.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
