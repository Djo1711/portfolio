"use client";

import { useLocale } from "@/lib/locale-context";
import { ProjectCard } from "./project-card";
import { ScrollReveal } from "./scroll-reveal";

export function Projects() {
  const { content } = useLocale();

  return (
    <section id="projects" className="relative mx-auto max-w-5xl px-6 py-24">
      <ScrollReveal>
        <h2 className="font-display text-2xl font-semibold text-white">{content.projects.heading}</h2>
        <p className="mt-2 max-w-2xl text-sm text-white/65">{content.projects.intro}</p>
      </ScrollReveal>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 sm:items-stretch">
        {content.projects.items.map((project, index) => (
          <ScrollReveal key={project.id} delay={index * 0.08} className="h-full">
            <ProjectCard project={project} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
