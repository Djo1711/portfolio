"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale-context";
import { GradientBackground } from "./gradient-background";
import { ScrollReveal } from "./scroll-reveal";

export function Contact() {
  const { content } = useLocale();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-24 text-center">
      <GradientBackground variant="reverse" />
      <div className="relative z-10 mx-auto max-w-2xl">
        <ScrollReveal>
          <h2 className="font-display text-2xl font-semibold text-white">{content.contact.heading}</h2>
          <p className="mt-4 text-sm text-white/75">{content.contact.body}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-full bg-accent-pink px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              {copied ? content.contact.copiedLabel : content.contact.copyLabel}
            </button>
            <a
              href={content.contact.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/90 transition-colors hover:bg-white/10"
            >
              {content.contact.linkedinLabel}
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
