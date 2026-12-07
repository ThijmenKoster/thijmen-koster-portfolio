interface ProjectArtworkProps {
  imageSrc: string;
  alt: string;
  fit?: "cover" | "contain";
  className?: string;
}

export function ProjectArtwork({
  imageSrc,
  alt,
  fit = "cover",
  className = "",
}: ProjectArtworkProps) {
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
