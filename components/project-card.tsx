import Image from "next/image";
import type { ProjectContent } from "@/content/types";
import { ProjectIllustration } from "./project-illustration";

export function ProjectCard({ project }: { project: ProjectContent }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-paper-raised">
      <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-line bg-paper">
        {project.status && (
          <span className="absolute left-3 top-3 z-10 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-paper">
            {project.status}
          </span>
        )}
        {project.logo ? (
          <div className="relative h-2/3 w-2/3">
            <Image
              src={project.logo}
              alt={`${project.name} logo`}
              fill
              sizes="(min-width: 640px) 25vw, 40vw"
              className="object-contain"
            />
          </div>
        ) : (
          <div className="absolute inset-0 opacity-70">
            <ProjectIllustration id={project.id} />
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-ink">{project.name}</h3>
          <span className="font-mono text-xs text-ink-faint">{project.domain}</span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-ink-soft">{project.problem}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="rounded-full border border-line px-2.5 py-1 text-xs text-ink-soft">
              {tech}
            </span>
          ))}
        </div>
        <p className="mt-4 text-sm italic text-accent">{project.angle}</p>
        <div className="mt-5 flex flex-1 items-end gap-3 text-sm">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line px-3 py-1.5 text-ink-soft transition-colors hover:border-line-strong hover:text-ink"
            >
              Live
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line px-3 py-1.5 text-ink-soft transition-colors hover:border-line-strong hover:text-ink"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
