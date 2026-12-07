import type { Metadata } from "next";
import { PortfolioGallery } from "@/components/PortfolioGallery";
import { portfolioProfile, projects } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "v2 Preview",
  robots: {
    index: false,
    follow: false,
  },
};

export default function V2PreviewPage() {
  return (
    <main>
      <div className="border-b border-line bg-surface">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-2.5 text-[12px] text-ink-muted md:px-14">
          <span>v2 — Testomgeving (niet zichtbaar in Google)</span>
          <span>thijmenkoster.nl/v2</span>
        </div>
      </div>

      {/* Opening Statement */}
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
    </main>
  );
}
