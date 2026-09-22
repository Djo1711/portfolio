import { About } from "@/components/about";
import { Contact } from "@/components/contact";
import { Experience } from "@/components/experience";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import { Projects } from "@/components/projects";
import { SelfHostedInfra } from "@/components/self-hosted-infra";
import { Skills } from "@/components/skills";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <SelfHostedInfra />
        <Skills />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
