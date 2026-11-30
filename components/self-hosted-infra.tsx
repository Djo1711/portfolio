"use client";

import { useLocale } from "@/lib/locale-context";
import { InfraDiagram } from "./infra-diagram";
import { ScrollReveal } from "./scroll-reveal";

export function SelfHostedInfra() {
  const { content } = useLocale();

  return (
    <section className="relative mx-auto max-w-5xl px-6 py-16">
      <ScrollReveal>
        <div className="grid gap-8 rounded-3xl border border-line bg-paper-raised p-8 sm:grid-cols-[1.2fr_1fr] sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">{content.infra.heading}</h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-soft">{content.infra.body}</p>
          </div>
          <div className="h-40">
            <InfraDiagram />
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
