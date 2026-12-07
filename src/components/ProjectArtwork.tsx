"use client";

import { useEffect, useRef, useState } from "react";

interface ProjectArtworkProps {
  imageSrc: string;
  videoSrc?: string;
  interactiveVideo?: boolean;
  priority?: boolean;
  alt: string;
  fit?: "cover" | "contain";
  className?: string;
}

export function ProjectArtwork({
  imageSrc,
  videoSrc,
  interactiveVideo = false,
  priority = false,
  alt,
  fit = "cover",
  className = "",
}: ProjectArtworkProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoadVideo, setShouldLoadVideo] = useState(interactiveVideo);

  useEffect(() => {
    if (!videoSrc || interactiveVideo || shouldLoadVideo) return;
    const node = containerRef.current;
    if (!node) return;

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
  }, [videoSrc, interactiveVideo, shouldLoadVideo]);

  if (videoSrc) {
    return (
      <div
        ref={containerRef}
        className={`relative overflow-hidden bg-ink ${className}`}
      >
        {shouldLoadVideo ? (
          <video
            src={videoSrc}
            poster={imageSrc}
            controls={interactiveVideo}
            autoPlay={!interactiveVideo}
            muted={!interactiveVideo}
            loop={!interactiveVideo}
            playsInline
            preload={interactiveVideo ? "metadata" : "none"}
            aria-label={alt}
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
            src={imageSrc}
            alt={alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-surface ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageSrc}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        fetchPriority={priority ? "high" : "auto"}
        decoding={priority ? "sync" : "async"}
        className={
          fit === "contain"
            ? "h-full w-full object-contain p-5 sm:p-10 md:p-14"
            : "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        }
      />
    </div>
  );
}
