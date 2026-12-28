import Image from "next/image";
import { VideoPlayButton } from "@/components/media/VideoPlayButton";
import { ArrowUpRight } from "@/components/ui/Icons";
import { projects, type Project } from "@/data/projects";

/** Portfolio entries with real work behind them (not the "your project" slot). */
export const caseProjects = projects.filter((project) => project.slug !== "next-project");

function linkLabel(href: string) {
  return href.includes("youtube.com") ? "Watch on YouTube" : "Visit website";
}

export function ProjectCard({
  project,
  mediaClassName = "aspect-[4/3]",
  sizes = "(min-width: 1024px) 50vw, 100vw",
  showDescription = true,
}: {
  project: Project;
  mediaClassName?: string;
  sizes?: string;
  showDescription?: boolean;
}) {
  return (
    <article className="flex h-full flex-col">
      <div
        className={`media ${project.scrollPreview ? "scroll-shot" : "media-zoom"} ${mediaClassName}`}
      >
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? project.name}
            fill
            sizes={sizes}
            className="object-cover"
          />
        ) : null}
        {project.video ? <VideoPlayButton video={project.video} title={project.name} /> : null}
      </div>

      <div className="pt-5">
        <h3 className="text-2xl sm:text-[1.75rem]">{project.name}</h3>
        {showDescription ? (
          <p className="mt-2 max-w-2xl text-ink-2">{project.description}</p>
        ) : null}
        <ul aria-label="Services" className="mt-4 flex flex-wrap gap-2">
          {project.services.map((service) => (
            <li key={service} className="chip">
              {service}
            </li>
          ))}
        </ul>
        {project.href ? (
          <a
            href={project.href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link mt-4 min-h-11"
          >
            {linkLabel(project.href)}
            <span className="sr-only">: {project.name} (opens in a new tab)</span>
            <ArrowUpRight />
          </a>
        ) : null}
      </div>
    </article>
  );
}
