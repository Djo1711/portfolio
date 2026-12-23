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
    title: "Data & AI Engineer",
    tagline: "Freshly graduated engineer (Data & AI) - this portfolio walks you through my projects and my skills.",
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
      "Fresh out of ECE Paris, Data & AI track. I got my start at Renault Group, in data engineering, then at Wakam, in full stack development. I'm convinced hand-coding has less and less of a future, AI already automates a good share of it, and what really matters is knowing how to make the right calls: understanding the data, the architecture, the product. That's what's drawing me toward a role in data or AI, a sector with real staying power. Outside of client work, I build and host my own projects, down to the server they run on, mostly out of curiosity.",
  },
  projects: {
    heading: "Projects",
    intro: "A few personal projects I build and host myself, plus some group projects from school.",
    items: [
      {
        id: "trouvetontaf",
        name: "TrouveTonTaf",
        domain: "github.com/Djo1711/trouvetontaf",
        problem:
          "I started TrouveTonTaf to organize my job search, learn Go by building something real, and grow as an AI engineer. I delegated the MVP (backend, frontend) to AI so I could focus on the agent: a tool-use loop on the Claude API, written by hand with no framework, to understand every mechanism.",
        stack: ["Go", "PostgreSQL + pgvector", "sqlc + goose", "templ + htmx", "Claude API", "Docker"],
        angle:
          "Application tracking and read-only Gmail access already work. Next up: the Gmail agent, then a RAG to recommend job postings and source cover letters.",
        liveUrl: null,
        githubUrl: "https://github.com/Djo1711/trouvetontaf",
        status: "In progress",
      },
      {
        id: "gvvb",
        name: "GVVB",
        domain: "gvvb.fr",
        problem:
          "The volleyball club's old site was outdated, badly organized and confusing. I volunteered to rebuild it from scratch, design to deployment.",
        stack: ["Next.js", "React"],
        angle: "I keep it updated all season long, results, photos, news, like the club's own little blog.",
        liveUrl: "https://gvvb.fr",
        githubUrl: null,
        logo: "/projects/logos/gvvb-logo.png",
      },
      {
        id: "metron-pricing",
        name: "Metron-pricing",
        domain: "metron-pricing.fr",
        problem:
          "My graduation project, built with a team of six. Most of the group majored in finance and worked on the pricing and arbitrage models, I handled the site, front and back.",
        stack: ["FastAPI", "React", "Supabase", "QuantLib", "yfinance"],
        angle: "The most technical project of the bunch, and my first real taste of working with people who don't code.",
        liveUrl: "https://metron-pricing.fr",
        githubUrl: null,
        logo: "/projects/logos/metron-pricing-logo.png",
      },
      {
        id: "rubiks-clock",
        name: "Rubik's Clock",
        domain: "rubiksclock.fr",
        problem:
          "I learned to solve the Rubik's Clock on YouTube. Once I had the method down I wanted to go fast, but beginner technique meant bad times. I fell down the speedcubing rabbit hole, algorithms, phases, techniques, and wanted a real timer for myself. So I built one.",
        stack: ["Next.js"],
        angle: "A timer built for me, with the completion algorithms always at hand.",
        liveUrl: "https://rubiksclock.fr",
        githubUrl: null,
        logo: "/projects/logos/rubiks-clock-logo.png",
      },
      {
        id: "soiree-popcorn",
        name: "Soirée Popcorn",
        domain: "soireepopcorn.fr",
        problem:
          "Picking a movie as a family is always the same struggle. The Tinder-style swipe idea was already floating around school and social media, I made it mine to practice, and to try out Claude's SuperPowers plugin along the way.",
        stack: ["Next.js"],
        angle: "A simple project on the data side, more about testing a new tool than impressing anyone.",
        liveUrl: "https://soireepopcorn.fr",
        githubUrl: null,
        logo: "/projects/logos/soiree-popcorn-logo.png",
      },
      {
        id: "travelai",
        name: "TravelAI",
        domain: "github.com/Djo1711/travelai",
        problem:
          "A two-person school project: a trip-itinerary recommender that adapts to budget and time available. My teammate handled the geospatial data (OSM, a graph of places), I built the recommendation model, the API and the interface.",
        stack: ["PyTorch Geometric", "FastAPI", "Streamlit", "GeoPandas"],
        angle: "My first real ML project: a Graph Attention Network trained to recommend places based on user context.",
        liveUrl: null,
        githubUrl: "https://github.com/Djo1711/travelai",
        logo: "/projects/logos/travelai-logo.png",
      },
      {
        id: "semantic-analysis",
        name: "Semantic Analysis",
        domain: "github.com/Djo1711/semantic-analysis-project-fork",
        problem:
          "A group school project: a tool that reads a user's free-text answers and recommends a job profile and key skills. I focused on the semantic engine, SBERT sentence embeddings combined with TF-IDF to score closeness to each competency.",
        stack: ["Sentence-BERT", "scikit-learn", "Streamlit"],
        angle: "My first real dive into NLP: comparing free text against a skills database using sentence embeddings.",
        liveUrl: null,
        githubUrl: "https://github.com/Djo1711/semantic-analysis-project-fork",
        logo: "/projects/logos/semantic-analysis-logo.png",
      },
      {
        id: "imdb-kafka",
        name: "IMDB + Kafka",
        domain: "github.com/Djo1711/imdb-kafka-bigdata",
        problem:
          "A group school project: analysis of the IMDB dataset (millions of movies and people), plus a Kafka pipeline that streams Wikipedia edits on popular movies and actors in real time to spot activity spikes.",
        stack: ["Pandas", "Apache Kafka", "Docker"],
        angle: "My first real taste of Big Data: handling huge datasets and real-time streams with the same tools used in production.",
        liveUrl: null,
        githubUrl: "https://github.com/Djo1711/imdb-kafka-bigdata",
        logo: "/projects/logos/imdb-kafka-logo.png",
      },
    ],
  },
  infra: {
    heading: "Self-hosted infrastructure",
    body:
      "I was running everything for free on Vercel, until curiosity won: I wanted my own domain names. With Claude by my side, I built my own infra, Cloudflare, Traefik, Docker, Coolify, on a Hetzner VPS. I provision, deploy and monitor it all solo, and this portfolio runs on the same stack.",
  },
  skills: {
    heading: "Skills",
    groups: [
      {
        category: "Data & AI",
        items: ["Prefect", "pandas", "scikit-learn", "Power BI", "Spotfire", "Claude Code", "Cursor", "Dust"],
      },
      { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind", "shadcn/ui", "HTML/CSS"] },
      { category: "Backend", items: ["C#/.NET", "Python", "FastAPI", "SQL/NoSQL", "PostgreSQL", "Snowflake"] },
      { category: "Testing", items: ["Vitest", "React Testing Library", "pytest", "xUnit", "SonarCloud"] },
      {
        category: "Cloud/DevOps",
        items: ["Azure", "GCP", "Terraform", "Docker", "GitHub Actions", "Datadog", "Auth0"],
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
    body: "Open to data / AI roles. Come say hi.",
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
