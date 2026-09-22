"use client";

import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Projects } from "@/components/projects";
import { SelfHostedInfra } from "@/components/self-hosted-infra";
import { Skills } from "@/components/skills";
import { Experience } from "@/components/experience";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Projects />
      <SelfHostedInfra />
      <Skills />
      <Experience />
      <Contact />
    </>
  );
}
