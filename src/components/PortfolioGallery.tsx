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

export function PortfolioGallery({ projects }: PortfolioGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<"Alles" | ProjectCategory>(
    "Alles"
  );
  const [viewMode, setViewMode] = useState<"grid" | "index">("grid");

  const filteredProjects =
    activeCategory === "Alles"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  return (
    <section id="werk" className="mx-auto max-w-[1360px] px-6 py-20 md:px-12 md:py-28">
      {/* Toolbar: Section Title + Filters + View Mode */}
      <div className="mb-12 flex flex-col gap-6 border-b border-rule pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
            Geselecteerd Werk ({String(filteredProjects.length).padStart(2, "0")})
          </p>
          <h2 className="mt-2 font-serif text-4xl tracking-tight text-ink md:text-5xl">
            Projecten &amp; Studies
          </h2>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 lg:justify-end">
          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter op categorie"
            className="flex flex-wrap items-center gap-1.5"
          >
            {categories.map((category) => {
              const isActive = activeCategory === category;
              const count =
                category === "Alles"
                  ? projects.length
                  : projects.filter((p) => p.category === category).length;

              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`cursor-pointer border px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                    isActive
                      ? "border-ink bg-ink text-paper"
                      : "border-rule bg-transparent text-ink-muted hover:border-ink hover:text-ink"
                  }`}
                >
                  {category}{" "}
                  <span className={isActive ? "text-paper/70" : "text-ink-muted/70"}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Grid / Index Switch */}
          <div className="inline-flex border border-rule">
            <button
              type="button"
              onClick={() => setViewMode("grid")}
              className={`cursor-pointer px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                viewMode === "grid"
                  ? "bg-paper-elevated text-ink font-medium"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              Galerij
            </button>
            <button
              type="button"
              onClick={() => setViewMode("index")}
              className={`cursor-pointer border-l border-rule px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.12em] transition-colors ${
                viewMode === "index"
                  ? "bg-paper-elevated text-ink font-medium"
                  : "text-ink-muted hover:text-ink"
              }`}
            >
              Index
            </button>
          </div>
        </div>
      </div>

      {/* Asymmetric Editorial Grid View */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-12">
          {filteredProjects.map((project, idx) => {
            // Intentional asymmetric rhythm: 7/5 alternating with 5/7
            const spanClass =
              idx % 4 === 0
                ? "md:col-span-7"
                : idx % 4 === 1
                  ? "md:col-span-5 md:mt-16"
                  : idx % 4 === 2
                    ? "md:col-span-5"
                    : "md:col-span-7 md:mt-10";

            const aspectClass =
              idx % 4 === 0 || idx % 4 === 3
                ? "aspect-[4/3]"
                : "aspect-[4/4.3]";

            return (
              <article key={project.slug} className={spanClass}>
                <Link
                  href={`/project/${project.slug}`}
                  className="group block focus:outline-none"
                >
                  <div className="mb-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.14em] text-ink-muted">
                    <span>
                      {project.index} / {project.category}
                    </span>
                    <span>{project.year}</span>
                  </div>

                  <ProjectArtwork
                    project={project}
                    className={`${aspectClass} w-full border border-rule`}
                  />

                  <div className="mt-5 flex items-baseline justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-3xl tracking-tight text-ink transition-colors group-hover:text-accent">
                        {project.title}
                      </h3>
                      <p className="mt-1.5 max-w-md text-sm leading-relaxed text-ink-muted">
                        {project.subtitle}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="font-mono text-xs text-ink-muted transition-transform duration-300 group-hover:translate-x-1 group-hover:text-accent"
                    >
                      →
                    </span>
                  </div>
                </Link>
              </article>
            );
          })}
        </div>
      ) : (
        /* Editorial Archive Index View */
        <div className="divide-y divide-rule border-b border-rule">
          {filteredProjects.map((project) => (
            <Link
              key={project.slug}
              href={`/project/${project.slug}`}
              className="group grid grid-cols-12 items-center gap-4 py-6 transition-colors hover:bg-paper-elevated/70 md:px-4"
            >
              <span className="col-span-2 font-mono text-xs text-ink-muted md:col-span-1">
                {project.index}
              </span>
              <span className="col-span-10 font-serif text-2xl text-ink transition-colors group-hover:text-accent md:col-span-4 md:text-3xl">
                {project.title}
              </span>
              <span className="col-span-12 text-sm text-ink-muted md:col-span-4">
                {project.subtitle}
              </span>
              <span className="col-span-6 font-mono text-[11px] uppercase tracking-[0.12em] text-ink-muted md:col-span-2">
                {project.category}
              </span>
              <span className="col-span-6 text-right font-mono text-xs text-ink-muted md:col-span-1">
                {project.year}
              </span>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
