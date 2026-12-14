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
    title: project.title,
    description: project.lead,
    alternates: {
      canonical: `/project/${project.slug}`,
    },
    openGraph: {
      type: "article",
      locale: "nl_NL",
      url: `https://thijmenkoster.nl/project/${project.slug}`,
      title: `${project.title} — ${portfolioProfile.name}`,
      description: project.lead,
      images: [
        {
          url: project.imageSrc,
          alt: project.title,
        },
      ],
    },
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

  const creativeWorkJsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.lead,
    url: `https://thijmenkoster.nl/project/${project.slug}`,
    image: `https://thijmenkoster.nl${project.imageSrc}`,
    dateCreated: project.year,
    genre: project.category,
    inLanguage: "nl-NL",
    creator: {
      "@type": "Person",
      "@id": "https://thijmenkoster.nl/#person",
      name: portfolioProfile.name,
      url: "https://thijmenkoster.nl",
    },
  };

  return (
    <main className="mx-auto max-w-[1400px] px-6 pb-20 pt-10 md:px-14 md:pt-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(creativeWorkJsonLd),
        }}
      />
      {/* Back navigation */}
      <div className="mb-14">
        <Link
          href="/#werk"
          className="text-[14px] text-ink-muted transition-colors hover:text-ink"
        >
          ← Alle projecten
        </Link>
      </div>

      {/* Editorial Project Intro */}
      <section className="grid grid-cols-1 gap-12 pb-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <h1 className="text-4xl font-medium leading-[1.06] tracking-[-0.035em] text-ink sm:text-6xl">
            {project.title}
          </h1>
          <p className="mt-6 max-w-2xl text-[18px] leading-[1.55] text-ink sm:text-[20px]">
            {project.lead}
          </p>

          <div className="mt-6 space-y-4 max-w-2xl text-[15px] leading-[1.65] text-ink-muted">
            {project.story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          {project.liveUrl && (
            <div className="mt-8">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-[15px] font-medium text-ink underline decoration-line underline-offset-8 transition-colors hover:decoration-ink"
              >
                Bekijk live website ↗
              </a>
            </div>
          )}
        </div>

        <dl className="grid grid-cols-2 gap-x-8 gap-y-6 self-start border-t border-line pt-6 text-[14px] lg:col-span-4 lg:col-start-9 lg:border-t-0 lg:pt-2">
          <div>
            <dt className="text-[13px] text-ink-muted">Type</dt>
            <dd className="mt-1 text-ink">{project.projectType}</dd>
          </div>
          <div>
            <dt className="text-[13px] text-ink-muted">Categorie</dt>
            <dd className="mt-1 text-ink">{project.category}</dd>
          </div>
          <div>
            <dt className="text-[13px] text-ink-muted">Jaar</dt>
            <dd className="mt-1 text-ink">{project.year}</dd>
          </div>
          <div>
            <dt className="text-[13px] text-ink-muted">Opdracht</dt>
            <dd className="mt-1 text-ink">{project.course}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-[13px] text-ink-muted">Rol</dt>
            <dd className="mt-1 text-ink">{project.role}</dd>
          </div>
          <div className="col-span-2">
            <dt className="text-[13px] text-ink-muted">Tools</dt>
            <dd className="mt-1 text-ink">{project.tools.join(" · ")}</dd>
          </div>
        </dl>
      </section>

      {/* Curated Visual Sequence — no duplicate cover, natural pacing */}
      <section className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-12 md:gap-y-24">
        {project.plates.map((plate) => {
          const spanClass =
            plate.layout === "half" ? "md:col-span-6" : "md:col-span-12";

          return (
            <figure
              key={plate.videoSrc ?? plate.imageSrc}
              className={`${spanClass} space-y-3`}
            >
              <ProjectArtwork
                imageSrc={plate.imageSrc}
                videoSrc={plate.videoSrc}
                interactiveVideo={Boolean(plate.videoSrc)}
                alt={plate.caption}
                fit={plate.fit ?? "contain"}
                className={
                  plate.videoSrc
                    ? "aspect-video w-full"
                    : plate.aspect === "portrait"
                      ? "aspect-[3/4] w-full"
                      : plate.aspect === "square"
                        ? "aspect-square w-full"
                        : plate.aspect === "landscape"
                          ? "aspect-[16/10] w-full"
                          : "w-full"
                }
              />
              <figcaption className="text-[13px] text-ink-muted">
                {plate.caption}
              </figcaption>
            </figure>
          );
        })}
      </section>

      {/* Next Project */}
      <nav
        aria-label="Volgende project"
        className="mt-28 border-t border-line pt-12 md:mt-36"
      >
        <p className="text-[13px] text-ink-muted">Volgend project</p>
        <Link
          href={`/project/${nextProject.slug}`}
          className="group mt-2 flex items-baseline justify-between gap-6"
        >
          <span className="text-3xl font-medium tracking-[-0.03em] text-ink transition-opacity group-hover:opacity-60 sm:text-5xl">
            {nextProject.title}
          </span>
          <span className="text-[14px] text-ink-muted transition-transform duration-300 group-hover:translate-x-1">
            →
          </span>
        </Link>
      </nav>
    </main>
  );
}
