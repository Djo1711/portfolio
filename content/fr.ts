import type { SiteContent } from "./types";

export const fr: SiteContent = {
  locale: "fr",
  nav: {
    about: "À propos",
    projects: "Projets",
    skills: "Compétences",
    experience: "Expérience",
    contact: "Contact",
  },
  hero: {
    name: "Geoffroy Boccon-Liaudet",
    title: "Ingénieur logiciel - Full Stack",
    tagline: "Je construis des produits de bout en bout - et l'infrastructure qui les fait tourner.",
    githubUrl: "https://github.com/Djo1711",
    githubLabel: "GitHub",
    linkedinUrl: "https://www.linkedin.com/in/geoffroy-boccon-liaudet",
    linkedinLabel: "LinkedIn",
    email: "gbliaudet@gmail.com",
    cvUrl: "/cv-geoffroy-boccon-liaudet.pdf",
    cvLabel: "CV (PDF)",
    scrollHint: "Défiler",
  },
  about: {
    heading: "À propos",
    body:
      "J'aime prendre un problème du premier croquis jusqu'à la prod : les choix d'architecture, le code qui va avec, et l'infrastructure qui le fait tourner. Ingénieur logiciel full stack formé à l'ECE Paris (Master Data & AI), avec une expérience en production chez Wakam et Renault Group. En dehors du travail client, je développe et j'opère mes propres projets en solo, jusqu'au serveur qui les héberge.",
  },
  projects: {
    heading: "Projets",
    intro: "Quatre projets que j'ai conçus, développés et que j'opère seul, en production.",
    items: [
      {
        id: "gvvb",
        name: "GVVB",
        domain: "gvvb.fr",
        problem:
          "Le club de volley Garches Vaucresson avait besoin de gérer les inscriptions, les résultats et les actus du club, auparavant éparpillés entre formulaires papier et page Facebook.",
        stack: ["Next.js", "React"],
        angle:
          "En prod, utilisé par un vrai club - construit dans le cadre de mon rôle de capitaine d'équipe et membre du bureau.",
        liveUrl: "https://gvvb.fr",
        githubUrl: null,
        logo: "/projects/logos/gvvb-logo.png",
      },
      {
        id: "metron-pricing",
        name: "Metron-pricing",
        domain: "metron-pricing.fr",
        problem:
          "La valorisation et la détection d'arbitrage sur les produits structurés restent opaques pour les non-spécialistes - j'ai construit un outil qui les valorise et repère les écarts de prix, avec un module pédagogique pour expliquer les modèles.",
        stack: ["FastAPI", "React", "Supabase", "QuantLib", "yfinance"],
        angle: "Le projet le plus technique - modélisation financière et produit réel, bonne preuve de profondeur.",
        liveUrl: "https://metron-pricing.fr",
        githubUrl: null,
        logo: "/projects/logos/metron-pricing-logo.png",
      },
      {
        id: "rubiks-clock",
        name: "Rubik's Clock",
        domain: "rubiksclock.fr",
        problem:
          "Les speedcubeurs ont besoin d'un chronomètre précis et sans distraction pour l'épreuve Rubik's Clock - les chronomètres génériques ne collent pas à ses règles d'inspection/chronométrage.",
        stack: ["Next.js"],
        angle: "Un projet ludique - montre la diversité et le plaisir de coder en dehors du travail client.",
        liveUrl: "https://rubiksclock.fr",
        githubUrl: null,
        logo: "/projects/logos/rubiks-clock-logo.png",
      },
      {
        id: "soiree-popcorn",
        name: "Soirée Popcorn",
        domain: "soireepopcorn.fr",
        problem:
          "Choisir un film à plusieurs se transforme toujours en 20 minutes de débat - cette appli permet à 2 à 8 personnes de swiper les films façon Tinder jusqu'à ce que le groupe trouve un match.",
        stack: ["Next.js"],
        angle: "Un projet social/UX - montre le sens produit, pas seulement l'ingénierie.",
        liveUrl: "https://soireepopcorn.fr",
        githubUrl: null,
        logo: "/projects/logos/soiree-popcorn-logo.svg",
      },
    ],
  },
  infra: {
    heading: "Infrastructure self-hosted",
    body:
      "Début 2026, j'ai migré mes quatre projets de Vercel vers un VPS Hetzner auto-géré. Je les fais tourner avec Docker et Coolify derrière un reverse proxy Traefik, avec le DNS et la protection en périphérie via Cloudflare, je provisionne, déploie, surveille et opère le tout en solo, pour quatre applications en production. Ce portfolio tourne lui-même sur la même infrastructure.",
  },
  skills: {
    heading: "Compétences",
    groups: [
      { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind", "shadcn/ui", "HTML/CSS"] },
      { category: "Backend", items: ["C#/.NET", "Python", "FastAPI", "SQL/NoSQL", "PostgreSQL", "Snowflake"] },
      { category: "Tests", items: ["Vitest", "React Testing Library", "pytest", "xUnit", "SonarCloud"] },
      {
        category: "Cloud/DevOps",
        items: ["Azure", "GCP", "Terraform", "Docker", "GitHub Actions", "Datadog", "Auth0"],
      },
      {
        category: "Data & IA",
        items: ["Prefect", "pandas", "scikit-learn", "Power BI", "Spotfire", "Claude Code", "Cursor", "Dust"],
      },
    ],
  },
  experience: {
    heading: "Expérience",
    items: [
      {
        company: "Wakam",
        role: "Software Engineer",
        location: "Paris, France",
        period: "Fév.-août 2026",
        intro: "Assureur digital B2B2C français, leader européen de l'assurance embarquée, présent dans 32 pays.",
        highlights: [
          "Conception et développement d'un nouveau portail partenaires from scratch : frontend React/TypeScript, backend-for-frontend C#/.NET, connexion via Auth0.",
          "Construit surtout en mob programming avec deux ingénieurs seniors - trois claviers, un seul écran.",
          "Campagne de tests de charge avec Locust sur l'API partenaires, et rédaction de l'ADR sur le modèle de droits d'accès.",
          "Mis en production avant la fin du stage, avec les premiers partenaires qui y envoyaient déjà de vraies données.",
        ],
      },
      {
        company: "Ampère (Renault Group)",
        role: "Data Engineer",
        location: "Aubevoye, France",
        period: "Avr.-août 2025",
        intro: "Filiale 100 % électrique et software du Groupe Renault, créée en 2023.",
        highlights: [
          "Scraping et consolidation d'avis clients sur les véhicules électriques depuis des forums dans une dizaine de pays, pour combler le manque de données internes.",
          "Pipeline NLP (CamemBERT) pour repérer automatiquement les commentaires sur le confort thermique, du surapprentissage jusqu'à un F1-score de 0,92.",
          "Prototypage de tableaux de bord Spotfire pour que les ingénieurs non techniques puissent explorer les résultats eux-mêmes.",
        ],
      },
      {
        company: "Axibio",
        role: "Assistant ingénieur IoT",
        location: "Puteaux, France",
        period: "Janv. 2024",
        intro: "Startup française de cleantech qui conçoit des points de collecte intelligents pour les biodéchets.",
        highlights: [
          "Tests et câblage du matériel IoT (capteurs, servomoteurs, contrôle d'accès) installé dans chaque borne.",
          "Trois jours sur le terrain avec l'équipe opérations pour retaper des bornes partout en France.",
        ],
      },
      {
        company: "Exclusive Networks",
        role: "Stagiaire support cybersécurité",
        location: "Boulogne-Billancourt, France",
        period: "Déc. 2022-févr. 2023",
        intro: "Distributeur mondial de cybersécurité, entre des éditeurs comme Fortinet et des revendeurs partout dans le monde.",
        highlights: [
          "Immersion dans l'équipe avant-vente et support pour apprendre les bases réseau et la logique d'une cyberattaque.",
          "Obtention au passage des trois premières certifications NSE de Fortinet.",
        ],
      },
    ],
    cvUrl: "/cv-geoffroy-boccon-liaudet.pdf",
    cvLabel: "Télécharger le CV complet (PDF)",
  },
  contact: {
    heading: "Contact",
    body: "Ouvert aux opportunités d'ingénieur logiciel - discutons.",
    email: "gbliaudet@gmail.com",
    copyLabel: "Copier l'e-mail",
    copiedLabel: "Copié !",
    linkedinUrl: "https://www.linkedin.com/in/geoffroy-boccon-liaudet",
    linkedinLabel: "LinkedIn",
  },
  footer: {
    infraNote: "Conçu, développé et self-hosted en solo - Docker, Coolify, Traefik, Cloudflare, sur un VPS Hetzner.",
  },
};
