"use client";

import { useLocale } from "@/lib/locale-context";
import { ScrollReveal } from "./scroll-reveal";

export function Experience() {
  const { content } = useLocale();

  return (
    <section id="experience" className="relative mx-auto max-w-3xl px-6 py-24">
      <ScrollReveal>
        <h2 className="font-display text-2xl font-semibold text-white">{content.experience.heading}</h2>
      </ScrollReveal>
      <div className="mt-10 space-y-8">
        {content.experience.items.map((item, index) => (
          <ScrollReveal key={item.company} delay={index * 0.08}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-7">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-white">
                  {item.role} · {item.company}
                </h3>
                <span className="font-mono text-xs text-white/50">{item.period}</span>
              </div>
              <p className="mt-1 text-xs uppercase tracking-wide text-white/50">{item.location}</p>
              <p className="mt-4 text-sm italic leading-relaxed text-white/60">{item.intro}</p>
              <ul className="mt-4 space-y-2.5">
                {item.highlights.map((highlight) => (
                  <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-white/80">
                    <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-cyan" />
                    {highlight}
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
      </div>
      <ScrollReveal delay={0.15}>
        <a
          href={content.experience.cvUrl}
          className="mt-8 inline-block rounded-full border border-white/20 px-4 py-2 text-sm text-white/90 transition-colors hover:bg-white/10"
        >
          {content.experience.cvLabel}
        </a>
      </ScrollReveal>
    </section>
  );
}
