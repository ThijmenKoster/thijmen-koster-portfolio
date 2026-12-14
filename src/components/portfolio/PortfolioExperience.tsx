"use client";

import type { MouseEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { portfolioProfile, projects, type Project } from "@/data/portfolio";
import { CaseStudySheet } from "./CaseStudySheet";

const CYCLING_DISCIPLINES = [
  "identiteiten",
  "verpakkingen",
  "magazines",
  "fotoboeken",
  "video-edits",
  "websites",
];

const DISCIPLINE_INDEX = [
  {
    id: "01",
    title: "Merkidentiteit & Logo",
    summary:
      "Van eerste handgetekende schets tot strak gevectoriseerd beeldmerk, kleurcodes en complete huisstijl die op elk middel klopt.",
    imageSrc: "/projects/pegasus/logo-presentatie-1.jpg",
    projectSlug: "the-flying-pegasus",
    mat: "light" as const,
  },
  {
    id: "02",
    title: "Packaging & Dielines",
    summary:
      "Drukklare platte werktekeningen (dielines), materiaalkeuzes en realistische mockups — zoals het matzwarte schuifblikje van BITE.",
    imageSrc: "/projects/bite/dieline-1.jpg",
    projectSlug: "bite-chew-on-it",
    mat: "light" as const,
  },
  {
    id: "03",
    title: "Editorial & Print",
    summary:
      "Magazines, menukaarten en publicaties met doordachte marges, typografisch ritme en balans tussen witruimte en fotografie.",
    imageSrc: "/projects/hygge/page-02.jpg",
    projectSlug: "hygge-wintereditie",
    mat: "light" as const,
  },
  {
    id: "04",
    title: "Motion & Video",
    summary:
      "Korte, ritmische promovideo's met donkere color grading en strakke UI-data-overlays in beeld.",
    imageSrc: "/projects/movefit/poster.jpg",
    projectSlug: "movefit-promo",
    mat: "dark" as const,
  },
  {
    id: "05",
    title: "Webdesign & AI-Workflow",
    summary:
      "Snelle, moderne websites van ontwerp tot live lancering — gecombineerd met slimme AI-tools om tempo en kwaliteit te verbinden.",
    imageSrc: "/projects/medhemscience/cover.jpg",
    projectSlug: "medhemscience",
    mat: "web" as const,
  },
  {
    id: "06",
    title: "Fotografie & Lightroom",
    summary:
      "Eigen locatiefotografie en kleurgrading in Adobe Lightroom als basis voor drukwerk en redactionele projecten zoals Drachten in Beeld.",
    imageSrc: "/projects/drachten/cover.jpg",
    projectSlug: "drachten-in-beeld",
    mat: "dark" as const,
  },
];

const PROCESS_STEPS = [
  {
    num: "01.",
    title: "Onderzoek & richting",
    body: "Doelgroep, moodboard en scherpe keuzes vooraf — zodat elk ontwerp een duidelijke reden heeft in plaats van losse decoratie.",
  },
  {
    num: "02.",
    title: "Vorm, raster & systeem",
    body: "Schetsen, vectoriseren, typografie en kleur terugbrengen tot één herkenbaar systeem dat werkt op print, verpakking én scherm.",
  },
  {
    num: "03.",
    title: "Afwerking & oplevering",
    body: "Van drukklare dieline en InDesign-spreads tot geoptimaliseerde web- en videobestanden die direct live kunnen.",
  },
];

const MANIFESTO_WORDS =
  "Goed ontwerp schreeuwt niet. Het brengt rust, structuur en een eigen gezicht — of dat nu op een metalen blikje, een gedrukt magazine, een video-edit of een live website staat.".split(
    " "
  );

export function PortfolioExperience() {
  const [darkMode, setDarkMode] = useState(false);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [showDock, setShowDock] = useState(false);
  const [marqueePaused, setMarqueePaused] = useState(false);
  const [videoPaused, setVideoPaused] = useState(false);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const [activeDiscipline, setActiveDiscipline] = useState(0);
  const [activeProjectIndex, setActiveProjectIndex] = useState<number | null>(
    null
  );
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [litRatio, setLitRatio] = useState(0.18);

  const lastScrollY = useRef(0);
  const manifestoRef = useRef<HTMLElement>(null);
  const videoSlotRef = useRef<HTMLDivElement>(null);
  const movefitVideoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setWordIndex((prev) => (prev + 1) % CYCLING_DISCIPLINES.length);
    }, 2800);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const node = videoSlotRef.current;
    if (!node || shouldLoadVideo) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadVideo(true);
          observer.disconnect();
        }
      },
      { rootMargin: "200px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [shouldLoadVideo]);

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      setShowDock(currentY > 260);
      if (currentY < 80) {
        setHeaderVisible(true);
      } else if (currentY > lastScrollY.current + 6) {
        setHeaderVisible(false);
      } else if (currentY < lastScrollY.current - 6) {
        setHeaderVisible(true);
      }
      lastScrollY.current = currentY;

      if (manifestoRef.current) {
        const rect = manifestoRef.current.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = (vh * 0.92 - rect.top) / (rect.height * 0.85);
        setLitRatio(Math.max(0.25, Math.min(1, progress)));
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(portfolioProfile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${portfolioProfile.email}`;
    }
  };

  const toggleMovefitVideo = () => {
    const video = movefitVideoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setVideoPaused(false);
    } else {
      video.pause();
      setVideoPaused(true);
    }
  };

  const handleProjectLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    idx: number
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    setActiveProjectIndex(idx);
  };

  const handleSlugLinkClick = (
    e: MouseEvent<HTMLAnchorElement>,
    slug: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    const idx = projects.findIndex((p) => p.slug === slug);
    if (idx !== -1) {
      e.preventDefault();
      setActiveProjectIndex(idx);
    }
  };

  const activeProject: Project | null =
    activeProjectIndex !== null ? projects[activeProjectIndex] : null;

  const lightBg = darkMode
    ? "bg-[#121411] text-[#EEEDE6]"
    : "bg-[#EEEDE6] text-[#161815]";
  const lightMuted = darkMode ? "text-[#EEEDE6]/65" : "text-[#6A6A62]";
  const lightRule = darkMode ? "border-[#EEEDE6]/14" : "border-[#161815]/15";
  const stoneBg = darkMode
    ? "bg-[#1E211C] text-[#EEEDE6]"
    : "bg-[#DFDDD3] text-[#161815]";
  const darkBandBg = darkMode
    ? "border-y border-[#EEEDE6]/12 bg-[#191C18] text-[#EEEDE6]"
    : "bg-[#161815] text-[#EEEDE6]";

  const currentDiscipline = DISCIPLINE_INDEX[activeDiscipline];
  const litCount = Math.round(litRatio * MANIFESTO_WORDS.length);

  return (
    <div
      className={`min-h-screen overflow-x-clip transition-colors duration-300 ${lightBg}`}
    >
      {/* Smart Sticky Header */}
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md transition-transform duration-300 ${lightRule} ${
          darkMode ? "bg-[#121411]/92" : "bg-[#EEEDE6]/92"
        } ${headerVisible ? "translate-y-0" : "-translate-y-full"}`}
      >
        <div className="mx-auto flex h-[72px] max-w-[1380px] items-center justify-between gap-2 px-5 sm:px-6 md:px-12">
          <a
            href="#top"
            className="shrink-0 whitespace-nowrap text-[14px] font-semibold uppercase tracking-[0.06em] sm:text-[15px]"
          >
            Thijmen Koster
          </a>

          <nav
            aria-label="Hoofdnavigatie"
            className={`hidden items-center gap-8 text-[14px] md:flex ${lightMuted}`}
          >
            <a
              href="#werk"
              className="transition-opacity hover:opacity-100 hover:text-current"
            >
              Werk
            </a>
            <a
              href="#disciplines"
              className="transition-opacity hover:opacity-100 hover:text-current"
            >
              Disciplines
            </a>
            <a
              href="#aanpak"
              className="transition-opacity hover:opacity-100 hover:text-current"
            >
              Aanpak
            </a>
            <a
              href="/over"
              className="transition-opacity hover:opacity-100 hover:text-current"
            >
              Over
            </a>
            <a
              href="#contact"
              className="transition-opacity hover:opacity-100 hover:text-current"
            >
              Contact
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <a
              href="/over"
              className={`whitespace-nowrap text-[13px] font-medium md:hidden ${lightMuted}`}
            >
              Over
            </a>
            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label="Wissel licht en donker thema"
              className={`inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center whitespace-nowrap border text-[12px] font-medium transition-colors sm:h-auto sm:w-auto sm:px-3 sm:py-2 ${
                darkMode
                  ? "border-[#EEEDE6]/25 text-[#EEEDE6]/80 hover:border-[#EEEDE6] hover:text-[#EEEDE6]"
                  : "border-[#161815]/20 text-[#6A6A62] hover:border-[#161815] hover:text-[#161815]"
              }`}
            >
              <span className="hidden sm:inline">
                {darkMode ? "Licht" : "Donker"}
              </span>
              <span className="sm:hidden" aria-hidden="true">
                {darkMode ? (
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth="1.5">
                    <circle cx="8" cy="8" r="3.2" />
                    <path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M12.6 3.4l-1.1 1.1M4.5 11.5l-1.1 1.1" strokeLinecap="round" />
                  </svg>
                ) : (
                  <svg viewBox="0 0 16 16" className="h-3.5 w-3.5 fill-current">
                    <path d="M13.4 10.6A5.6 5.6 0 0 1 5.4 2.6a.5.5 0 0 0-.7-.6A6.5 6.5 0 1 0 14 11.3a.5.5 0 0 0-.6-.7Z" />
                  </svg>
                )}
              </span>
            </button>
            <button
              type="button"
              onClick={handleCopyEmail}
              className={`group inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap border py-1 pl-3 pr-1 text-[12px] font-medium transition-colors sm:gap-3 sm:py-1.5 sm:pl-4 sm:pr-1.5 sm:text-[13px] ${
                darkMode
                  ? "border-[#EEEDE6]/30 text-[#EEEDE6] hover:border-[#EEEDE6]"
                  : "border-[#161815]/30 text-[#161815] hover:border-[#161815]"
              }`}
            >
              <span>{copiedEmail ? "Gekopieerd ✓" : "Mail mij"}</span>
              <span
                className={`inline-flex h-6 w-6 items-center justify-center text-[12px] transition-transform group-hover:translate-x-0.5 sm:h-7 sm:w-7 sm:text-[13px] ${
                  darkMode
                    ? "bg-[#EEEDE6] text-[#161815]"
                    : "bg-[#161815] text-[#EEEDE6]"
                }`}
              >
                →
              </span>
            </button>
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <section id="top" className="pt-[116px] md:pt-[144px]">
          <div className="mx-auto max-w-[1380px] px-6 pb-16 md:px-12 md:pb-24">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8">
                <p
                  className={`mb-6 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] ${lightMuted}`}
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
                  Mediavormgeven Portfolio — 2025 / 2026
                </p>

                <h1 className="text-[2.5rem] font-medium leading-[1.08] tracking-[-0.04em] sm:text-6xl lg:text-[3.75rem] xl:text-[4.75rem]">
                  <span className="block">Ik ontwerp</span>
                  <span className="block">
                    <button
                      type="button"
                      onClick={() =>
                        setWordIndex(
                          (prev) => (prev + 1) % CYCLING_DISCIPLINES.length
                        )
                      }
                      title="Klik om te wisselen"
                      className={`inline-block cursor-pointer text-left underline decoration-[2px] underline-offset-[0.14em] [text-decoration-skip-ink:auto] transition-opacity hover:opacity-75 ${
                        darkMode
                          ? "text-[#EEEDE6]/65 decoration-[#EEEDE6]/35"
                          : "text-[#6A6A62] decoration-[#161815]/25"
                      }`}
                    >
                      <span key={wordIndex} className="word-cycle inline-block">
                        {CYCLING_DISCIPLINES[wordIndex]}
                      </span>
                    </button>
                  </span>
                  <span className="block">die kloppen tot in detail.</span>
                </h1>
              </div>

              <div className="lg:col-span-4 lg:pb-2">
                <p className={`text-[15px] leading-[1.65] ${lightMuted}`}>
                  {portfolioProfile.bio}
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href="#werk"
                    className={`group inline-flex items-center gap-3 py-2.5 pl-5 pr-2.5 text-[14px] font-medium transition-opacity hover:opacity-90 ${
                      darkMode
                        ? "bg-[#EEEDE6] text-[#161815]"
                        : "bg-[#161815] text-[#EEEDE6]"
                    }`}
                  >
                    <span>Bekijk selectie</span>
                    <span
                      className={`inline-flex h-7 w-7 items-center justify-center transition-transform group-hover:translate-y-0.5 ${
                        darkMode
                          ? "bg-[#161815] text-[#EEEDE6]"
                          : "bg-[#EEEDE6] text-[#161815]"
                      }`}
                    >
                      ↓
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Full-Bleed Horizontal Portfolio Strip */}
          <div className={`relative border-t ${lightRule}`}>
            <button
              type="button"
              onClick={() => setMarqueePaused((p) => !p)}
              aria-label={
                marqueePaused ? "Speel overzicht af" : "Pauzeer overzicht"
              }
              className={`absolute left-1/2 top-0 z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full shadow-md transition-transform hover:scale-105 ${
                darkMode
                  ? "border border-[#EEEDE6]/20 bg-[#232621] text-[#EEEDE6]"
                  : "bg-[#FFFFFF] text-[#161815]"
              }`}
            >
              {marqueePaused ? (
                <svg
                  viewBox="0 0 12 14"
                  className="ml-0.5 h-3.5 w-3.5 fill-current"
                  aria-hidden="true"
                >
                  <path d="M1 1.2v11.6L11 7 1 1.2z" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 12 14"
                  className="h-3.5 w-3.5 fill-current"
                  aria-hidden="true"
                >
                  <rect x="1.5" y="1" width="3" height="12" rx="0.5" />
                  <rect x="7.5" y="1" width="3" height="12" rx="0.5" />
                </svg>
              )}
            </button>

            <div className="overflow-hidden py-8 md:py-10">
              <div
                className={`marquee-track gap-4 ${
                  marqueePaused ? "is-paused" : ""
                }`}
              >
                {[...projects, ...projects].map((project, i) => {
                  const isDuplicate = i >= projects.length;
                  const objectPos =
                    project.slug === "bite-chew-on-it"
                      ? "object-[center_36%]"
                      : project.slug === "hygge-wintereditie"
                        ? "object-[center_22%]"
                        : "object-center";
                  return (
                    <a
                      key={`${project.slug}-${i}`}
                      href={`/project/${project.slug}`}
                      aria-hidden={isDuplicate || undefined}
                      tabIndex={isDuplicate ? -1 : undefined}
                      onClick={(e) => handleSlugLinkClick(e, project.slug)}
                      className="group relative h-[220px] w-[270px] shrink-0 overflow-hidden bg-[#161815] text-left sm:h-[300px] sm:w-[420px]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={project.imageSrc}
                        alt={isDuplicate ? "" : project.title}
                        loading={i < 3 ? "eager" : "lazy"}
                        fetchPriority={i === 0 ? "high" : "auto"}
                        className={`h-full w-full object-cover ${objectPos} transition-transform duration-700 ease-out group-hover:scale-[1.04]`}
                      />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/75 via-black/30 to-transparent px-5 pb-4 pt-10 text-[#FFFFFF]">
                        <span className="text-[15px] font-medium">
                          {project.title}
                        </span>
                        <span className="text-[11px] uppercase tracking-[0.12em] text-white/75">
                          {project.category}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* DARK MANIFESTO BAND */}
        <section
          ref={manifestoRef}
          className={`py-24 md:py-36 ${darkBandBg}`}
        >
          <div className="mx-auto max-w-[1380px] px-6 md:px-12">
            <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
              <div className="lg:col-span-3">
                <p className="flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#EEEDE6]/60">
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#EEEDE6]" />
                  Visie
                </p>
              </div>

              <div className="lg:col-span-9">
                <p className="text-3xl font-medium leading-[1.2] tracking-[-0.03em] sm:text-5xl">
                  {MANIFESTO_WORDS.map((word, idx) => (
                    <span
                      key={`${word}-${idx}`}
                      className="inline-block transition-opacity duration-300"
                      style={{
                        opacity: idx < litCount ? 1 : 0.35,
                        marginRight: "0.28em",
                      }}
                    >
                      {word}
                    </span>
                  ))}
                </p>

                <div className="mt-14 grid grid-cols-2 gap-8 border-t border-[#EEEDE6]/15 pt-8 sm:grid-cols-3">
                  <div>
                    <p className="text-3xl font-medium tracking-[-0.03em]">
                      {String(projects.length).padStart(2, "0")}
                    </p>
                    <p className="mt-1 text-[13px] text-[#EEEDE6]/60">
                      Geselecteerde projecten
                    </p>
                  </div>
                  <div>
                    <p className="text-3xl font-medium tracking-[-0.03em]">
                      5+
                    </p>
                    <p className="mt-1 text-[13px] text-[#EEEDE6]/60">
                      Disciplines: foto tot web
                    </p>
                  </div>
                  <div className="col-span-2 sm:col-span-1">
                    <p className="text-3xl font-medium tracking-[-0.03em]">
                      MBO
                    </p>
                    <p className="mt-1 text-[13px] text-[#EEEDE6]/60">
                      Mediavormgeven — Nederland
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SELECTED WORK — 60/40 Stacked Case Study Rows with crawlable links */}
        <section id="werk" className="py-24 md:py-36">
          <div className="mx-auto max-w-[1380px] px-6 md:px-12">
            <div className="mb-14 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-7">
                <p
                  className={`mb-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] ${lightMuted}`}
                >
                  <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
                  Geselecteerd Werk
                </p>
                <h2 className="text-4xl font-medium leading-[1.06] tracking-[-0.035em] sm:text-5xl">
                  Zes projecten van schets tot eindproduct.
                </h2>
              </div>
              <div className="lg:col-span-5 lg:text-right">
                <p className={`text-[14px] ${lightMuted}`}>
                  Klik op een project om het volledige procesblad te openen.
                </p>
              </div>
            </div>

            <div className={`divide-y border-y ${lightRule}`}>
              {projects.map((project, idx) => (
                <article
                  key={project.slug}
                  className="grid grid-cols-1 gap-8 py-12 lg:grid-cols-12 lg:gap-12 lg:py-16"
                >
                  {/* Left 60%: Media */}
                  <div
                    ref={project.videoSrc ? videoSlotRef : undefined}
                    className="lg:col-span-7"
                  >
                    <div className="group relative aspect-[16/10] w-full overflow-hidden bg-[#161815]">
                      <a
                        href={`/project/${project.slug}`}
                        onClick={(e) => handleProjectLinkClick(e, idx)}
                        aria-label={`Bekijk project ${project.title}`}
                        className="block h-full w-full"
                      >
                        {project.videoSrc && shouldLoadVideo ? (
                          <video
                            ref={movefitVideoRef}
                            src={project.videoSrc}
                            poster={project.imageSrc}
                            autoPlay
                            muted
                            loop
                            playsInline
                            preload="none"
                            aria-label={project.title}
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
                            loading="lazy"
                            decoding="async"
                            className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] ${
                              project.slug === "hygge-wintereditie"
                                ? "object-top"
                                : project.slug === "bite-chew-on-it"
                                  ? "object-[center_36%]"
                                  : project.slug === "medhemscience"
                                    ? "object-left-top scale-[1.03] group-hover:scale-[1.05]"
                                    : "object-center"
                            }`}
                          />
                        )}
                      </a>

                      {project.videoSrc && shouldLoadVideo && (
                        <button
                          type="button"
                          onClick={toggleMovefitVideo}
                          aria-label={
                            videoPaused ? "Speel video af" : "Pauzeer video"
                          }
                          className="absolute bottom-4 right-4 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#FFFFFF] text-[#161815] shadow-md transition-transform hover:scale-105"
                        >
                          {videoPaused ? (
                            <svg
                              viewBox="0 0 12 14"
                              className="ml-0.5 h-3.5 w-3.5 fill-current"
                              aria-hidden="true"
                            >
                              <path d="M1 1.2v11.6L11 7 1 1.2z" />
                            </svg>
                          ) : (
                            <svg
                              viewBox="0 0 12 14"
                              className="h-3.5 w-3.5 fill-current"
                              aria-hidden="true"
                            >
                              <rect x="1.5" y="1" width="3" height="12" rx="0.5" />
                              <rect x="7.5" y="1" width="3" height="12" rx="0.5" />
                            </svg>
                          )}
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Right 40%: Structured Case Metadata */}
                  <div className="flex flex-col justify-between lg:col-span-5">
                    <div>
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-block px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.12em] ${
                            darkMode
                              ? "bg-[#EEEDE6]/10 text-[#EEEDE6]"
                              : "bg-[#DFDDD3] text-[#161815]"
                          }`}
                        >
                          Case {String(idx + 1).padStart(2, "0")}/
                          {String(projects.length).padStart(2, "0")}
                        </span>
                        <span className={`text-[12px] ${lightMuted}`}>
                          {project.projectType} · {project.year}
                        </span>
                      </div>

                      <h3 className="mt-5 text-3xl font-medium tracking-[-0.03em] sm:text-4xl">
                        <a
                          href={`/project/${project.slug}`}
                          onClick={(e) => handleProjectLinkClick(e, idx)}
                          className="transition-opacity hover:opacity-65"
                        >
                          {project.title}
                        </a>
                      </h3>

                      <p
                        className={`mt-2 text-[11px] uppercase tracking-[0.12em] ${lightMuted}`}
                      >
                        {project.category} / {project.tools.join(" · ")}
                      </p>

                      <p
                        className={`mt-6 border-t pt-5 text-[15px] leading-[1.65] ${lightRule} ${lightMuted}`}
                      >
                        {project.lead}
                      </p>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-6">
                      <a
                        href={`/project/${project.slug}`}
                        onClick={(e) => handleProjectLinkClick(e, idx)}
                        className="group inline-flex items-center gap-2 border-b border-current pb-1 text-[14px] font-medium transition-opacity hover:opacity-70"
                      >
                        <span>Open case study</span>
                        <span className="transition-transform group-hover:translate-x-1">
                          →
                        </span>
                      </a>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className={`text-[14px] transition-opacity hover:opacity-100 ${lightMuted}`}
                        >
                          Live website ↗
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* INTERACTIVE DISCIPLINES INDEX */}
        <section id="disciplines" className={`py-20 md:py-28 ${stoneBg}`}>
          <div className="mx-auto max-w-[1380px] px-6 md:px-12">
            <p
              className={`mb-10 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] ${lightMuted}`}
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
              Wat ik maak
            </p>

            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
              <div className={`divide-y border-y lg:col-span-6 ${lightRule}`}>
                {DISCIPLINE_INDEX.map((item, idx) => {
                  const isActive = idx === activeDiscipline;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveDiscipline(idx)}
                      onClick={() => setActiveDiscipline(idx)}
                      className={`flex w-full cursor-pointer items-center justify-between py-5 text-left transition-opacity ${
                        isActive ? "opacity-100" : "opacity-45 hover:opacity-80"
                      }`}
                    >
                      <div className="flex items-baseline gap-5">
                        <span className="text-[12px] uppercase tracking-[0.12em]">
                          {item.id}
                        </span>
                        <span className="text-2xl font-medium tracking-[-0.025em] sm:text-3xl">
                          {item.title}
                        </span>
                      </div>
                      <span
                        className={`text-[18px] transition-transform ${
                          isActive
                            ? "translate-x-0 opacity-100"
                            : "-translate-x-2 opacity-0"
                        }`}
                      >
                        →
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="lg:sticky lg:top-28 lg:col-span-6">
                <a
                  href={`/project/${currentDiscipline.projectSlug}`}
                  onClick={(e) =>
                    handleSlugLinkClick(e, currentDiscipline.projectSlug)
                  }
                  className={`group block overflow-hidden border ${
                    currentDiscipline.mat === "light"
                      ? darkMode
                        ? "border-[#EEEDE6]/15 bg-[#FFFFFF]"
                        : "border-[#161815]/10 bg-[#FFFFFF]"
                      : "border-[#161815]/12 bg-[#161815]"
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={currentDiscipline.imageSrc}
                      alt={currentDiscipline.title}
                      loading="lazy"
                      className={
                        currentDiscipline.mat === "light"
                          ? "h-full w-full object-contain p-2 transition-transform duration-700 group-hover:scale-[1.02]"
                          : currentDiscipline.mat === "web"
                            ? "h-full w-full scale-[1.03] object-cover object-left-top transition-transform duration-700 group-hover:scale-[1.05]"
                            : "h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      }
                    />
                  </div>
                </a>
                <p
                  className={`mt-5 max-w-lg text-[15px] leading-[1.65] ${lightMuted}`}
                >
                  {currentDiscipline.summary}
                </p>
                <a
                  href={`/project/${currentDiscipline.projectSlug}`}
                  onClick={(e) =>
                    handleSlugLinkClick(e, currentDiscipline.projectSlug)
                  }
                  className="mt-4 inline-flex items-center gap-2 border-b border-current pb-0.5 text-[14px] font-medium"
                >
                  Bekijk bijbehorend project →
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* PROCESS / AANPAK BAND */}
        <section
          id="aanpak"
          className={`py-24 md:py-36 ${darkBandBg}`}
        >
          <div className="mx-auto max-w-[1380px] px-6 md:px-12">
            <div className="max-w-2xl">
              <p className="mb-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[#EEEDE6]/60">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#EEEDE6]" />
                Aanpak
              </p>
              <h2 className="text-4xl font-medium leading-[1.06] tracking-[-0.035em] sm:text-5xl">
                Helder proces, geen ruis.
              </h2>
            </div>

            <div className="mt-16 grid grid-cols-1 gap-12 md:grid-cols-3">
              {PROCESS_STEPS.map((step) => (
                <div
                  key={step.num}
                  className="border-t border-[#EEEDE6]/20 pt-7"
                >
                  <span className="text-[12px] uppercase tracking-[0.12em] text-[#EEEDE6]/55">
                    {step.num}
                  </span>
                  <h3 className="mt-3 text-2xl font-medium tracking-[-0.025em]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.65] text-[#EEEDE6]/70">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* CONTACT & OVERSIZED WORDMARK FOOTER */}
      <footer id="contact" className="pb-28 pt-24 md:pt-36">
        <div className="mx-auto max-w-[1380px] px-6 md:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p
                className={`mb-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.14em] ${lightMuted}`}
              >
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-current" />
                Contact
              </p>
              <h2 className="text-4xl font-medium leading-[1.06] tracking-[-0.035em] sm:text-6xl">
                Stage, opdracht of gewoon kennismaken?
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-4 lg:col-span-4 lg:justify-end">
              <a
                href={`mailto:${portfolioProfile.email}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleCopyEmail();
                }}
                className={`group inline-flex items-center gap-3 py-3 pl-5 pr-3 text-[14px] font-medium ${
                  darkMode
                    ? "bg-[#EEEDE6] text-[#161815]"
                    : "bg-[#161815] text-[#EEEDE6]"
                }`}
              >
                <span>
                  {copiedEmail
                    ? "E-mail gekopieerd ✓"
                    : portfolioProfile.email}
                </span>
                <span
                  className={`inline-flex h-7 w-7 items-center justify-center ${
                    darkMode
                      ? "bg-[#161815] text-[#EEEDE6]"
                      : "bg-[#EEEDE6] text-[#161815]"
                  }`}
                >
                  ↗
                </span>
              </a>
            </div>
          </div>

          <div className={`mt-20 overflow-hidden border-t pt-10 ${lightRule}`}>
            <p className="select-none whitespace-nowrap text-center text-[clamp(1.85rem,8.3vw,132px)] font-semibold leading-[0.88] tracking-[-0.055em] uppercase">
              THIJMEN KOSTER
            </p>
          </div>

          <div
            className={`mt-10 flex flex-col gap-3 border-t pt-6 text-[12px] uppercase tracking-[0.1em] sm:flex-row sm:items-center sm:justify-between ${lightRule} ${lightMuted}`}
          >
            <span>© 2026 Thijmen Koster — Mediavormgeven</span>
            <span>thijmenkoster.nl · Nederland</span>
          </div>
        </div>
      </footer>

      {/* Floating Bottom Utility Dock — reveals smoothly after scrolling past hero */}
      <div
        className={`fixed bottom-5 left-1/2 z-40 -translate-x-1/2 transition-all duration-300 ${
          showDock
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <div
          className={`flex items-center gap-1 rounded-full border p-1.5 shadow-lg backdrop-blur-md ${
            darkMode
              ? "border-[#EEEDE6]/20 bg-[#1F221E]/90 text-[#EEEDE6]"
              : "border-[#161815]/15 bg-[#FFFFFF]/90 text-[#161815]"
          }`}
        >
          <a
            href="#werk"
            className="rounded-full px-3 py-1.5 text-[12px] font-medium transition-opacity hover:opacity-65"
          >
            Werk
          </a>
          <a
            href="/over"
            className="rounded-full px-3 py-1.5 text-[12px] font-medium transition-opacity hover:opacity-65"
          >
            Over
          </a>
          <a
            href="#contact"
            className="rounded-full px-3 py-1.5 text-[12px] font-medium transition-opacity hover:opacity-65"
          >
            Contact
          </a>
          <span
            aria-hidden="true"
            className="mx-1 h-4 w-[1px] bg-current opacity-20"
          />
          <button
            type="button"
            onClick={() => setDarkMode((d) => !d)}
            aria-label="Wissel licht en donker thema"
            className={`cursor-pointer rounded-full px-3.5 py-1.5 text-[12px] font-medium transition-colors ${
              darkMode
                ? "bg-[#EEEDE6] text-[#161815]"
                : "bg-[#161815] text-[#EEEDE6]"
            }`}
          >
            {darkMode ? "Licht" : "Donker"}
          </button>
        </div>
      </div>

      {/* Split-Screen Editorial Case Study Sheet */}
      <CaseStudySheet
        project={activeProject}
        projectIndex={activeProjectIndex ?? 0}
        totalProjects={projects.length}
        onClose={() => setActiveProjectIndex(null)}
        onNext={() =>
          setActiveProjectIndex((prev) =>
            prev === null ? 0 : (prev + 1) % projects.length
          )
        }
      />
    </div>
  );
}
