"use client";

import { useEffect, useRef } from "react";
import type { Project } from "@/data/portfolio";

interface CaseStudySheetProps {
  project: Project | null;
  projectIndex: number;
  totalProjects: number;
  onClose: () => void;
  onNext: () => void;
}

export function CaseStudySheet({
  project,
  projectIndex,
  totalProjects,
  onClose,
  onNext,
}: CaseStudySheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!project) return;
    sheetRef.current?.scrollTo({ top: 0, behavior: "instant" });
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
      className="fade-in fixed inset-0 z-50 flex flex-col bg-[#161815]/85 backdrop-blur-md lg:flex-row"
    >
      {/* Left Pinned Stage */}
      <div
        onClick={onClose}
        className="relative hidden flex-1 cursor-pointer flex-col justify-between p-10 text-[#EEEDE6] lg:flex"
      >
        <div className="flex items-center justify-between gap-6 text-[12px] uppercase tracking-[0.12em] text-[#EEEDE6]/60">
          <span className="shrink-0 whitespace-nowrap">
            Case {String(projectIndex + 1).padStart(2, "0")} /{" "}
            {String(totalProjects).padStart(2, "0")}
          </span>
          <span className="whitespace-nowrap text-right">
            Klik ernaast of druk Esc
          </span>
        </div>

        <div className="my-auto flex items-center justify-center px-6">
          <div className="relative max-h-[64vh] w-full max-w-[480px] overflow-hidden bg-[#1F221E] shadow-2xl">
            {project.videoSrc ? (
              <video
                src={project.videoSrc}
                poster={project.imageSrc}
                autoPlay
                muted
                loop
                playsInline
                className="h-full w-full object-cover"
              >
                <track
                  kind="captions"
                  src="/projects/movefit/captions.vtt"
                  srcLang="nl"
                  label="Nederlands"
                />
              </video>
            ) : (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={project.imageSrc}
                alt={project.title}
                className="max-h-[64vh] w-full object-contain"
              />
            )}
          </div>
        </div>

        <div className="flex items-baseline justify-between text-[13px] text-[#EEEDE6]/70">
          <span>{project.course}</span>
          <span>{project.year}</span>
        </div>
      </div>

      {/* Right Editorial Paper Sheet */}
      <div
        ref={sheetRef}
        className="sheet-in relative flex h-full w-full flex-col overflow-y-auto bg-[#F7F6F2] text-[#161815] shadow-2xl lg:mt-4 lg:h-[calc(100%-1rem)] lg:w-[58%] lg:max-w-[820px] lg:rounded-tl-[36px]"
      >
        <div className="sticky top-0 z-20 flex items-center justify-between border-b border-[#161815]/12 bg-[#F7F6F2]/95 px-6 py-5 backdrop-blur-md md:px-12">
          <span className="text-[12px] uppercase tracking-[0.12em] text-[#6A6A62]">
            {project.projectType} · {project.category} · {project.year}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Sluit project"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D8D6CC] text-[18px] text-[#161815] transition-colors hover:bg-[#161815] hover:text-[#EEEDE6]"
          >
            ×
          </button>
        </div>

        <div className="px-6 py-10 md:px-12 md:py-14">
          <h2 className="text-4xl font-medium leading-[1.04] tracking-[-0.035em] text-[#161815] sm:text-5xl">
            {project.title}
          </h2>

          <p className="mt-5 text-[18px] leading-[1.5] text-[#161815]/90">
            {project.lead}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-x-8 gap-y-5 border-y border-[#E5E4DC] py-6 text-[14px]">
            <div>
              <dt className="text-[11px] uppercase tracking-[0.12em] text-[#6A6A62]">
                Opdracht
              </dt>
              <dd className="mt-1 text-[#161815]">{project.course}</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-[0.12em] text-[#6A6A62]">
                Rol
              </dt>
              <dd className="mt-1 text-[#161815]">{project.role}</dd>
            </div>
            <div className="col-span-2">
              <dt className="text-[11px] uppercase tracking-[0.12em] text-[#6A6A62]">
                Tools
              </dt>
              <dd className="mt-1 text-[#161815]">
                {project.tools.join(" · ")}
              </dd>
            </div>
          </dl>

          <div className="mt-8 space-y-4 text-[15px] leading-[1.7] text-[#45453F]">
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
                className="group inline-flex items-center gap-3 border border-[#161815] bg-[#161815] py-2.5 pl-5 pr-2.5 text-[14px] font-medium text-[#EEEDE6] transition-colors hover:bg-[#2B2E29]"
              >
                <span>Bekijk live website</span>
                <span className="inline-flex h-7 w-7 items-center justify-center bg-[#EEEDE6] text-[#161815] transition-transform group-hover:translate-x-0.5">
                  ↗
                </span>
              </a>
            </div>
          )}

          <div className="mt-12 space-y-10">
            {project.plates.map((plate) => {
              const isDuplicateHeroOnDesktop =
                !plate.videoSrc &&
                plate.imageSrc === project.imageSrc &&
                project.plates.length > 1;
              return (
                <figure
                  key={plate.videoSrc ?? plate.imageSrc}
                  className={`space-y-3 ${
                    isDuplicateHeroOnDesktop ? "lg:hidden" : ""
                  }`}
                >
                  <div className="overflow-hidden border border-[#161815]/10 bg-[#ECEAE2]">
                    {plate.videoSrc ? (
                      <video
                        src={plate.videoSrc}
                        poster={plate.imageSrc}
                        controls
                        playsInline
                        preload="metadata"
                        className="aspect-video w-full object-cover"
                      >
                        <track
                          kind="captions"
                          src="/projects/movefit/captions.vtt"
                          srcLang="nl"
                          label="Nederlands"
                        />
                      </video>
                    ) : (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={plate.imageSrc}
                        alt={plate.caption}
                        loading="lazy"
                        className={
                          plate.fit === "contain"
                            ? "w-full object-contain p-3 sm:p-5"
                            : "w-full object-cover"
                        }
                      />
                    )}
                  </div>
                  <figcaption className="text-[13px] text-[#6A6A62]">
                    {plate.caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>

          <div className="mt-16 flex items-center justify-between border-t border-[#E5E4DC] pt-8">
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer text-[14px] text-[#6A6A62] transition-colors hover:text-[#161815]"
            >
              ← Terug naar overzicht
            </button>
            <button
              type="button"
              onClick={onNext}
              className="group inline-flex cursor-pointer items-center gap-2 text-[15px] font-medium text-[#161815]"
            >
              <span>Volgend project</span>
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
