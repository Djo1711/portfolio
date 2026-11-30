"use client";

import { useLocale } from "@/lib/locale-context";
import { ScrollReveal } from "./scroll-reveal";

export function Skills() {
  const { content } = useLocale();

  return (
    <section id="skills" className="relative mx-auto max-w-5xl px-6 py-24">
      <ScrollReveal>
        <h2 className="font-display text-2xl font-semibold text-ink">{content.skills.heading}</h2>
      </ScrollReveal>
      <div className="mt-8 grid gap-6 sm:grid-cols-2 sm:items-stretch">
        {content.skills.groups.map((group, index) => (
          <ScrollReveal key={group.category} delay={index * 0.06} className="h-full">
            <div className="flex h-full flex-col rounded-2xl border border-line bg-paper-raised p-5">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-accent">
                {group.category}
              </h3>
              <div className="mt-3 flex flex-wrap content-start gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full border border-line px-2.5 py-1 text-xs text-ink-soft">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
