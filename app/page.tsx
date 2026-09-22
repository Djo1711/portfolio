"use client";

import { useLocale } from "@/lib/locale-context";
import { GradientBackground } from "@/components/gradient-background";

export default function Home() {
  const { content } = useLocale();
  return (
    <div className="relative min-h-screen overflow-hidden">
      <GradientBackground />
      <main className="p-8 text-white">{content.hero.name}</main>
    </div>
  );
}
