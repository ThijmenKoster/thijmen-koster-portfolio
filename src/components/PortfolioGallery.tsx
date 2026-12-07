"use client";

import Link from "next/link";
import { useState } from "react";
import {
  categories,
  type Project,
  type ProjectCategory,
} from "@/data/portfolio";
import { ProjectArtwork } from "./ProjectArtwork";

interface PortfolioGalleryProps {
  projects: Project[];
}

const aspectClasses: Record<Project["coverAspect"], string> = {
  portrait: "aspect-[3/4]",
  square: "aspect-[4/4.2]",
  landscape: "aspect-[16/10]",
};

export function PortfolioGallery({ projects }: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<"Alles" | ProjectCategory>(
    "Alles"
  );
  const [viewMode, setViewMode] = useState<"beeld" | "lijst">("beeld");

  const filteredProjects =
    activeCategory === "Alles"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section
      id="werk"
      className="mx-auto max-w-[1400px] px-6 pb-28 pt-8 md:px-14 md:pb-40"
    >
      {/* Minimal text-only filter bar */}
      <div className="mb-14 flex flex-wrap items-center justify-between gap-6 border-b border-line pb-4 md:mb-20">
        <div
          role="tablist"
          aria-label="Filter op categorie"
          className="flex flex-wrap items-center gap-6 text-[14px]"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`cursor-pointer pb-1 transition-colors ${
                  isActive
                    ? "border-b border-ink font-medium text-ink"
                    : "text-ink-muted hover:text-ink"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-5 text-[14px]">
          <button
            type="button"
            onClick={() => setViewMode("beeld")}
            className={`cursor-pointer transition-colors ${
              viewMode === "beeld"
                ? "font-medium text-ink"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Beeld
          </button>
          <button
            type="button"
            onClick={() => setViewMode("lijst")}
            className={`cursor-pointer transition-colors ${
              viewMode === "lijst"
                ? "font-medium text-ink"
                : "text-ink-muted hover:text-ink"
            }`}
          >
            Lijst
          </button>
        </div>
      </div>

      {/* Asymmetric Gallery Grid */}
      {viewMode === "beeld" ? (
        <div className="grid grid-cols-1 gap-x-14 gap-y-24 md:grid-cols-12 md:gap-y-36">
          {filteredProjects.map((project, idx) => {
            const placementClass =
              idx % 4 === 0
                ? "md:col-span-6"
                : idx % 4 === 1
                  ? "md:col-span-5 md:col-start-8 md:mt-24"
                  : idx % 4 === 2
                    ? "md:col-span-5"
                    : "md:col-span-6 md:col-start-7 md:mt-20";

            return (
              <article key={project.slug} className={placementClass}>
                <Link
                  href={`/project/${project.slug}`}
                  className="group block focus:outline-none"
                >
                  <ProjectArtwork
                    imageSrc={project.imageSrc}
                    videoSrc={project.videoSrc}
                    priority={idx === 0}
                    alt={project.title}
                    className={`${aspectClasses[project.coverAspect]} w-full`}
                  />

                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <h2 className="text-[18px] font-medium tracking-[-0.015em] text-ink transition-opacity group-hover:opacity-60">
                      {project.title}
                    </h2>
                    <span className="shrink-0 text-[13px] text-ink-muted">
                      {project.category}, {project.year}
                    </span>
                  </div>

                  <p className="mt-1 max-w-md text-[14px] leading-relaxed text-ink-muted">
                    {project.subtitle}
                  </p>
                </Link>
              </article>
            );
          })}
        </div>
      ) : (
        /* Clean Studio Index List */
        <div className="divide-y divide-line border-b border-line">
          {filteredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/project/${project.slug}`}
              className="group grid grid-cols-12 items-baseline gap-4 py-6 transition-colors hover:bg-surface/80 md:px-3"
            >
              <span className="col-span-12 text-[20px] font-medium tracking-[-0.02em] text-ink transition-opacity group-hover:opacity-60 md:col-span-4">
                {project.title}
              </span>
              <span className="col-span-12 text-[14px] text-ink-muted md:col-span-5">
                {project.subtitle}
              </span>
              <span className="col-span-6 text-[13px] text-ink-muted md:col-span-2">
                {project.category}
              </span>
              <span className="col-span-6 text-right text-[13px] text-ink-muted md:col-span-1">
                {project.year}
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
