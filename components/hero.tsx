"use client";

import { useLocale } from "@/lib/locale-context";
import { GradientBackground } from "./gradient-background";

export function Hero() {
  const { content } = useLocale();
  const { hero } = content;

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      <GradientBackground />
      <div className="relative z-10 max-w-2xl rounded-3xl border border-white/10 bg-white/5 px-8 py-10 backdrop-blur-xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-cyan">{hero.title}</p>
        <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">{hero.name}</h1>
        <p className="mt-4 text-base text-white/75 sm:text-lg">{hero.tagline}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
          <a
            href={hero.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/20 px-4 py-2 text-white/90 transition-colors hover:bg-white/10"
          >
            {hero.githubLabel}
          </a>
          <a
            href={hero.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/20 px-4 py-2 text-white/90 transition-colors hover:bg-white/10"
          >
            {hero.linkedinLabel}
          </a>
          <a
            href={`mailto:${hero.email}`}
            className="rounded-full border border-white/20 px-4 py-2 text-white/90 transition-colors hover:bg-white/10"
          >
            {hero.email}
          </a>
          <a
            href={hero.cvUrl}
            className="rounded-full bg-accent-pink px-4 py-2 font-medium text-white transition-opacity hover:opacity-90"
          >
            {hero.cvLabel}
          </a>
        </div>
      </div>
      <p className="absolute bottom-8 text-xs uppercase tracking-widest text-white/50">{hero.scrollHint}</p>
    </section>
  );
}
