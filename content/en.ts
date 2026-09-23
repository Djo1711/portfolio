import type { SiteContent } from "./types";

export const en: SiteContent = {
  locale: "en",
  nav: {
    about: "About",
    projects: "Projects",
    skills: "Skills",
    experience: "Experience",
    contact: "Contact",
  },
  hero: {
    name: "Geoffroy Boccon-Liaudet",
    title: "Software Engineer - Full Stack",
    tagline: "I build products end-to-end - and the infrastructure that runs them.",
    githubUrl: "https://github.com/Djo1711",
    githubLabel: "GitHub",
    linkedinUrl: "https://www.linkedin.com/in/geoffroy-boccon-liaudet",
    linkedinLabel: "LinkedIn",
    email: "gbliaudet@gmail.com",
    cvUrl: "/cv-geoffroy-boccon-liaudet.pdf",
    cvLabel: "Resume (PDF)",
    scrollHint: "Scroll",
  },
  about: {
    heading: "About",
    body:
      "I'm a Full Stack Software Engineer, MSc in Data & AI from ECE Paris (2021-2026), with production experience at Wakam and Renault Group. I like owning problems end-to-end, from architecture decisions down to the infrastructure that keeps things running. Outside of client work, I ship and operate my own projects solo, in production, on my own servers.",
  },
  projects: {
    heading: "Projects",
    intro: "Four projects I designed, built and operate solo, in production.",
    items: [
      {
        id: "gvvb",
        name: "GVVB",
        domain: "gvvb.fr",
        problem:
          "Garches Vaucresson Volley-Ball needed a way to manage member registrations, match results and club news, previously scattered across paper forms and a Facebook page.",
        stack: ["Next.js", "React"],
        angle: "In production, used by a real club - built in my role as team captain and board member.",
        liveUrl: "https://gvvb.fr",
        githubUrl: null,
      },
      {
        id: "metron-pricing",
        name: "Metron-pricing",
        domain: "metron-pricing.fr",
        problem:
          "Pricing and arbitrage detection on structured financial products is opaque to non-specialists - I built a tool that values them and flags mispricing, with a teaching module to explain the models.",
        stack: ["FastAPI", "React", "Supabase", "QuantLib", "yfinance"],
        angle: "The most technical project - financial modeling meets a real product, a good showcase of depth.",
        liveUrl: "https://metron-pricing.fr",
        githubUrl: null,
      },
      {
        id: "rubiks-clock",
        name: "Rubik's Clock",
        domain: "rubiksclock.fr",
        problem:
          "Speedcubers need a precise, distraction-free timer for the Rubik's Clock event - generic timers don't fit its specific inspection/timing rules.",
        stack: ["Next.js"],
        angle: "A playful project - shows range and that I enjoy coding beyond client work.",
        liveUrl: "https://rubiksclock.fr",
        githubUrl: null,
      },
      {
        id: "soiree-popcorn",
        name: "Soirée Popcorn",
        domain: "soireepopcorn.fr",
        problem:
          "Picking a movie as a group always turns into a 20-minute argument - this app lets 2-8 people swipe on films Tinder-style until the group gets a match.",
        stack: ["Next.js"],
        angle: "A social/UX-driven project - shows product sense, not just engineering.",
        liveUrl: "https://soireepopcorn.fr",
        githubUrl: null,
      },
    ],
  },
  infra: {
    heading: "Self-hosted infrastructure",
    body:
      "In early 2026 I migrated all four projects off Vercel onto a self-managed Hetzner VPS. I run them with Docker and Coolify behind a Traefik reverse proxy, with DNS and edge protection through Cloudflare, provisioning, deploying, monitoring and operating everything solo, for four production apps. This portfolio itself runs on the same setup.",
  },
  skills: {
    heading: "Skills",
    groups: [
      { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind", "shadcn/ui", "HTML/CSS"] },
      { category: "Backend", items: ["C#/.NET", "Python", "FastAPI", "SQL/NoSQL", "PostgreSQL", "Snowflake"] },
      { category: "Testing", items: ["Vitest", "React Testing Library", "pytest", "xUnit", "SonarCloud"] },
      {
        category: "Cloud/DevOps",
        items: ["Azure", "GCP", "Terraform", "Docker", "GitHub Actions", "Datadog", "Auth0"],
      },
      {
        category: "Data & AI",
        items: ["Prefect", "pandas", "scikit-learn", "Power BI", "Spotfire", "Claude Code", "Cursor", "Dust"],
      },
    ],
  },
  experience: {
    heading: "Experience",
    items: [
      {
        company: "Wakam",
        role: "Software Engineer",
        location: "Paris, France",
        period: "Feb-Aug 2026",
        summary:
          "Wakam is a French B2B2C digital insurer and Europe's leading embedded-insurance player, distributing white-label insurance products through 80+ partners in 32 countries. On the Partner Data eXchange (PDX) team, I first contributed to the team's existing Python/FastAPI data API, then helped design and build its replacement from scratch after the team decided to retire the legacy partner portal: a React/TypeScript frontend, a C#/.NET backend-for-frontend, Auth0-based authentication, and a full access-rights model, developed mostly through mob programming with two senior engineers. I also ran a Locust-based load-testing campaign on the partner API and wrote the architecture decision record for the access-rights design. By the end of the internship the new portal was live in production, with its first partners submitting real data through it.",
      },
      {
        company: "Ampère (Renault Group)",
        role: "Data Engineer",
        location: "Aubevoye, France",
        period: "Apr-Aug 2025",
        summary:
          "Ampère is Renault Group's all-electric vehicle and software subsidiary, spun off in 2023 to lead the group's shift to sustainable mobility. Working with the thermal-comfort engineering team, which had no data specialist on site, I scraped and consolidated customer reviews of electric vehicles from automotive forums across ten countries to compensate for the lack of internal feedback outside France and Germany. I then built an NLP classification pipeline in Python (CamemBERT embeddings) to automatically flag which comments related to thermal comfort, iterating through overfitting and class-imbalance issues before reaching a 0.92 F1-score, and prototyped Spotfire dashboards to make the results usable by non-technical engineers.",
      },
      {
        company: "Axibio",
        role: "IoT Engineering Assistant",
        location: "Puteaux, France",
        period: "Jan 2024",
        summary:
          "Axibio is a French environmental-tech startup that designs and operates smart collection points for food waste, used by restaurants and local municipalities. As an IoT engineering assistant, I tested and prepared the hardware (sensors, servo-motors, access-control units) used in on-site installations, helped maintain a partner database, and joined a three-day maintenance trip retrofitting units in the field.",
      },
      {
        company: "Exclusive Networks",
        role: "Cybersecurity Support Intern",
        location: "Boulogne-Billancourt, France",
        period: "Dec 2022-Feb 2023",
        summary:
          "Exclusive Networks is a global cybersecurity solutions distributor, connecting security vendors like Fortinet and Palo Alto Networks with resellers worldwide. Shadowing the pre-sales and support engineering team, I was introduced to network fundamentals and the attack kill-chain, and earned the first three Fortinet NSE certifications.",
      },
    ],
    cvUrl: "/cv-geoffroy-boccon-liaudet.pdf",
    cvLabel: "Download full CV (PDF)",
  },
  contact: {
    heading: "Contact",
    body: "Open to Software Engineer roles - let's talk.",
    email: "gbliaudet@gmail.com",
    copyLabel: "Copy email",
    copiedLabel: "Copied!",
    linkedinUrl: "https://www.linkedin.com/in/geoffroy-boccon-liaudet",
    linkedinLabel: "LinkedIn",
  },
  footer: {
    infraNote: "Designed, built and self-hosted solo - Docker, Coolify, Traefik, Cloudflare, on a Hetzner VPS.",
  },
};
