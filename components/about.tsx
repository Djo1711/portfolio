"use client";

import { useLocale } from "@/lib/locale-context";
import { ScrollReveal } from "./scroll-reveal";

export function About() {
  const { content } = useLocale();

  return (
    <section id="about" className="relative mx-auto max-w-3xl px-6 py-24">
      <ScrollReveal>
        <h2 className="font-display text-2xl font-semibold text-white">{content.about.heading}</h2>
        <p className="mt-4 text-base leading-relaxed text-white/75">{content.about.body}</p>
      </ScrollReveal>
    </section>
  );
}
