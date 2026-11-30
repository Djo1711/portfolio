"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/lib/locale-context";
import { LanguageToggle } from "./language-toggle";

const SECTIONS = [
  { id: "about", key: "about" },
  { id: "projects", key: "projects" },
  { id: "skills", key: "skills" },
  { id: "experience", key: "experience" },
  { id: "contact", key: "contact" },
] as const;

export function Nav() {
  const { content } = useLocale();
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "border-b border-line bg-paper" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
        <a href="#top" className="font-display text-sm font-semibold text-ink">
          GBL
        </a>
        <ul className="flex items-center gap-4 overflow-x-auto text-xs text-ink-faint sm:gap-6 sm:text-sm">
          {SECTIONS.map((section) => (
            <li key={section.id} className="shrink-0">
              <a href={`#${section.id}`} className="transition-colors hover:text-ink">
                {content.nav[section.key]}
              </a>
            </li>
          ))}
        </ul>
        <LanguageToggle />
      </nav>
    </header>
  );
}
