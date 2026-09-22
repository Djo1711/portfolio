"use client";

import { useLocale } from "@/lib/locale-context";

export function Footer() {
  const { content } = useLocale();

  return (
    <footer className="relative border-t border-white/10 px-6 py-10 text-center text-xs text-white/50">
      <p>{content.footer.infraNote}</p>
      <div className="mt-3 flex items-center justify-center gap-4">
        <a href={content.hero.githubUrl} target="_blank" rel="noreferrer" className="hover:text-white">
          {content.hero.githubLabel}
        </a>
        <a href={content.hero.linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-white">
          {content.hero.linkedinLabel}
        </a>
        <a href={`mailto:${content.hero.email}`} className="hover:text-white">
          {content.hero.email}
        </a>
      </div>
    </footer>
  );
}
