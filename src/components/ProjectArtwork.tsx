interface ProjectArtworkProps {
  imageSrc: string;
  videoSrc?: string;
  interactiveVideo?: boolean;
  alt: string;
  fit?: "cover" | "contain";
  className?: string;
}

export function ProjectArtwork({
  imageSrc,
  videoSrc,
  interactiveVideo = false,
  alt,
  fit = "cover",
  className = "",
}: ProjectArtworkProps) {
  if (videoSrc) {
    return (
      <div className={`relative overflow-hidden bg-ink ${className}`}>
        <video
          src={videoSrc}
          poster={imageSrc}
          controls={interactiveVideo}
          autoPlay={!interactiveVideo}
          muted={!interactiveVideo}
          loop={!interactiveVideo}
          playsInline
          preload="metadata"
          aria-label={alt}
          className="h-full w-full object-cover"
        />
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-surface ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={imageSrc}
        alt={alt}
        className={
          fit === "contain"
            ? "h-full w-full object-contain p-5 sm:p-10 md:p-14"
            : "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
        }
      />
    </div>
  );
}
