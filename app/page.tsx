"use client";

import { useLocale } from "@/lib/locale-context";
import { GradientBackground } from "@/components/gradient-background";
import { ScrollReveal } from "@/components/scroll-reveal";
import { Nav } from "@/components/nav";

export default function Home() {
  const { content } = useLocale();
  return (
    <div className="relative min-h-screen overflow-hidden">
      <GradientBackground />
      <Nav />
      <main className="p-8 text-white">
        <div className="h-[150vh]" />
        <ScrollReveal>
          {content.hero.name}
        </ScrollReveal>
      </main>
    </div>
  );
}
