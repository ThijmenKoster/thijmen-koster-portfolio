import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectArtwork } from "@/components/ProjectArtwork";
import {
  getProjectBySlug,
  portfolioProfile,
  projects,
} from "@/data/portfolio";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/project/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: `Project niet gevonden — ${portfolioProfile.name}` };
  }

  return {
    title: `${project.title} — ${portfolioProfile.name}`,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/project/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const nextProject = projects[(currentIndex + 1) % projects.length];

  return (
    <main className="mx-auto max-w-[1360px] px-6 py-12 md:px-12 md:py-20">
      {/* Top breadcrumb */}
      <div className="mb-10 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
        <Link
          href="/#werk"
          className="inline-flex items-center gap-2 transition-colors hover:text-ink"
        >
          ← Terug naar overzicht
        </Link>
        <span>
          Project {project.index} / {String(projects.length).padStart(2, "0")}
        </span>
      </div>

      {/* Header */}
      <header className="grid grid-cols-1 gap-8 border-b border-rule pb-12 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-8">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-accent">
            {project.category} — {project.course}
          </p>
          <h1 className="mt-3 font-serif text-5xl leading-[1.05] tracking-tight text-ink sm:text-7xl">
            {project.title}
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-muted">
            {project.subtitle}
          </p>

          {project.liveUrl && (
            <div className="mt-6">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2.5 border border-ink bg-ink px-5 py-2.5 font-mono text-xs uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent hover:border-accent"
              >
                Bekijk live website
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          )}
        </div>

        <dl className="grid grid-cols-2 gap-6 font-mono text-xs lg:col-span-4">
          <div>
            <dt className="text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              Jaar
            </dt>
            <dd className="mt-1 text-ink">{project.year}</dd>
          </div>
          <div>
            <dt className="text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              Rol
            </dt>
            <dd className="mt-1 text-ink">{project.role}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-[10px] uppercase tracking-[0.16em] text-ink-muted">
              Tools
            </dt>
            <dd className="mt-1 text-ink">{project.tools.join(", ")}</dd>
          </div>
        </dl>
      </header>

      {/* Main Cover Plate */}
      <div className="mt-12">
        <ProjectArtwork
          project={project}
          fit="contain"
          className="max-h-[76vh] w-full border border-rule flex items-center justify-center"
        />
      </div>

      {/* Story Breakdown */}
      <section className="mt-16 grid grid-cols-1 gap-12 border-b border-rule pb-16 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
            Overzicht
          </p>
          <p className="mt-3 font-serif text-2xl leading-snug text-ink">
            {project.summary}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3 lg:col-span-8">
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              01 / Vraagstuk
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/90">
              {project.challenge}
            </p>
          </div>
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              02 / Proces
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/90">
              {project.process}
            </p>
          </div>
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.16em] text-ink-muted">
              03 / Resultaat
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-ink/90">
              {project.outcome}
            </p>
          </div>
        </div>
      </section>

      {/* Secondary Visual Plates */}
      <section className="mt-16 space-y-12">
        {project.plates.map((plate, idx) => (
          <figure key={plate.caption} className="space-y-3">
            <ProjectArtwork
              project={project}
              imageSrc={plate.imageSrc}
              alt={plate.caption}
              fit={plate.fit ?? "contain"}
              className="w-full border border-rule"
            />
            <figcaption className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted">
              <span>Fig. {String(idx + 1).padStart(2, "0")}</span>
              <span>{plate.caption}</span>
            </figcaption>
          </figure>
        ))}
      </section>

      {/* Next Project Navigation */}
      <nav
        aria-label="Volgende project"
        className="mt-20 border-t border-rule pt-12"
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
          Volgend Project
        </p>
        <Link
          href={`/project/${nextProject.slug}`}
          className="group mt-3 flex items-baseline justify-between gap-6"
        >
          <span className="font-serif text-4xl text-ink transition-colors group-hover:text-accent sm:text-6xl">
            {nextProject.index} — {nextProject.title}
          </span>
          <span
            aria-hidden="true"
            className="font-mono text-lg text-ink-muted transition-transform duration-300 group-hover:translate-x-2 group-hover:text-accent"
          >
            →
          </span>
        </Link>
      </nav>
    </main>
  );
}
