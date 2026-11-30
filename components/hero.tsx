"use client";

import { useLocale } from "@/lib/locale-context";

export function Hero() {
  const { content } = useLocale();
  const { hero } = content;

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center px-6 text-center"
    >
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-faint">{hero.title}</p>
      <h1 className="mt-4 font-display text-4xl font-bold text-ink sm:text-5xl">{hero.name}</h1>
      <p className="mt-4 max-w-xl text-base text-ink-soft sm:text-lg">{hero.tagline}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
        <a
          href={hero.githubUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-line px-4 py-2 text-ink-soft transition-colors hover:border-line-strong hover:text-ink"
        >
          {hero.githubLabel}
        </a>
        <a
          href={hero.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className="rounded-full border border-line px-4 py-2 text-ink-soft transition-colors hover:border-line-strong hover:text-ink"
        >
          {hero.linkedinLabel}
        </a>
        <a
          href={`mailto:${hero.email}`}
          className="rounded-full border border-line px-4 py-2 text-ink-soft transition-colors hover:border-line-strong hover:text-ink"
        >
          {hero.email}
        </a>
        <a
          href={hero.cvUrl}
          className="rounded-full bg-accent px-4 py-2 font-medium text-paper transition-opacity hover:opacity-90"
        >
          {hero.cvLabel}
        </a>
      </div>
      <p className="absolute bottom-8 text-xs uppercase tracking-widest text-ink-faint">{hero.scrollHint}</p>
    </section>
  );
}
