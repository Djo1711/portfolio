"use client";

import { useLocale } from "@/lib/locale-context";

export function LanguageToggle() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="flex items-center gap-1 rounded-full border border-line p-1 text-xs">
      {(["en", "fr"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          aria-pressed={locale === code}
          className={`rounded-full px-2.5 py-1 uppercase tracking-wide transition-colors ${
            locale === code ? "bg-ink text-paper" : "text-ink-faint hover:text-ink"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
