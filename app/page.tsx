"use client";

import { useLocale } from "@/lib/locale-context";

export default function Home() {
  const { content } = useLocale();
  return <main className="p-8 text-white">{content.hero.name}</main>;
}
