"use client";

import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Projects } from "@/components/projects";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Projects />
    </>
  );
}
