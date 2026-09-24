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
      "I like taking a problem from first sketch to production: the architecture calls, the code that follows, and the infrastructure that keeps it running. Full stack engineer trained at ECE Paris (MSc Data & AI), with production experience at Wakam and Renault Group. Outside of client work, I ship and operate my own projects solo, down to the server they run on.",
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
        logo: "/projects/logos/gvvb-logo.png",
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
        logo: "/projects/logos/metron-pricing-logo.png",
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
        logo: "/projects/logos/rubiks-clock-logo.png",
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
        logo: "/projects/logos/soiree-popcorn-logo.svg",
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
        intro:
          "French B2B2C digital insurer, Europe's leading embedded-insurance player, live in 32 countries.",
        highlights: [
          "Helped design and build a brand-new partner portal from scratch: React/TypeScript frontend, C#/.NET backend-for-frontend, Auth0 login.",
          "Built it mostly through mob programming with two senior engineers - three keyboards, one screen.",
          "Ran a Locust load-testing campaign on the partner API and wrote the ADR for the access-rights model.",
          "Shipped to production before the internship ended, with the first partners already submitting real data.",
        ],
      },
      {
        company: "Ampère (Renault Group)",
        role: "Data Engineer",
        location: "Aubevoye, France",
        period: "Apr-Aug 2025",
        intro: "Renault Group's all-electric vehicle and software subsidiary, spun off in 2023.",
        highlights: [
          "Scraped and consolidated EV customer reviews from forums in ten countries to fill gaps in Renault's internal feedback data.",
          "Built an NLP pipeline (CamemBERT) to auto-tag thermal-comfort complaints, going from overfit to a 0.92 F1-score.",
          "Prototyped Spotfire dashboards so non-technical engineers could explore the results themselves.",
        ],
      },
      {
        company: "Axibio",
        role: "IoT Engineering Assistant",
        location: "Puteaux, France",
        period: "Jan 2024",
        intro: "French cleantech startup building smart collection points for food waste.",
        highlights: [
          "Tested and wired the IoT hardware (sensors, servo-motors, access control) that goes inside each unit.",
          "Spent three days in the field retrofitting units across France with the ops team.",
        ],
      },
      {
        company: "Exclusive Networks",
        role: "Cybersecurity Support Intern",
        location: "Boulogne-Billancourt, France",
        period: "Dec 2022-Feb 2023",
        intro: "Global cybersecurity distributor, connecting vendors like Fortinet to resellers worldwide.",
        highlights: [
          "Shadowed the pre-sales and support engineers to learn networking fundamentals and the attacker's playbook.",
          "Picked up the first three Fortinet NSE certifications along the way.",
        ],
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
