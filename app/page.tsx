"use client";

import { useLocale } from "@/lib/locale-context";
import { GradientBackground } from "@/components/gradient-background";
import { ScrollReveal } from "@/components/scroll-reveal";

export default function Home() {
  const { content } = useLocale();
  return (
    <div className="relative min-h-screen overflow-hidden">
      <GradientBackground />
      <main className="p-8 text-white">
        <div className="h-[150vh]" />
        <ScrollReveal>
          {content.hero.name}
        </ScrollReveal>
      </main>
    </div>
  );
}
