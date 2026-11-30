"use client";

import { useLocale } from "@/lib/locale-context";

export function Footer() {
  const { content } = useLocale();

  return (
    <footer className="relative border-t border-line px-6 py-10 text-center text-xs text-ink-faint">
      <p>{content.footer.infraNote}</p>
      <div className="mt-3 flex items-center justify-center gap-4">
        <a href={content.hero.githubUrl} target="_blank" rel="noreferrer" className="hover:text-ink">
          {content.hero.githubLabel}
        </a>
        <a href={content.hero.linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-ink">
          {content.hero.linkedinLabel}
        </a>
        <a href={`mailto:${content.hero.email}`} className="hover:text-ink">
          {content.hero.email}
        </a>
      </div>
    </footer>
  );
}
