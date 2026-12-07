import type { Project } from "@/data/portfolio";

interface ProjectArtworkProps {
  project: Project;
  imageSrc?: string;
  alt?: string;
  fit?: "cover" | "contain";
  className?: string;
}

export function ProjectArtwork({
  project,
  imageSrc,
  alt,
  fit = "cover",
  className = "",
}: ProjectArtworkProps) {
  const resolvedImage = imageSrc ?? project.imageSrc;

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{ backgroundColor: project.surfaceColor }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={resolvedImage}
        alt={alt ?? project.title}
        className={
          fit === "contain"
            ? "h-full w-full object-contain p-4 sm:p-8"
            : "h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        }
      />
    </div>
  );
}
