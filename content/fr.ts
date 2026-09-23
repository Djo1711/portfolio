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
      "Ingénieur logiciel full stack, diplômé du Master Data & AI de l'ECE Paris (2021-2026), avec une expérience en production chez Wakam et Renault Group. J'aime prendre en charge un problème de bout en bout, des choix d'architecture jusqu'à l'infrastructure qui fait tourner le tout. En dehors du travail client, je développe et j'opère mes propres projets en solo, en production, sur mes propres serveurs.",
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
        summary:
          "Wakam est un assureur digital B2B2C français, leader européen de l'assurance embarquée, qui distribue des produits d'assurance en marque blanche via plus de 80 partenaires dans 32 pays. Au sein de l'équipe Partner Data eXchange (PDX), j'ai d'abord contribué à l'API de données existante de l'équipe (Python/FastAPI), avant de participer à la conception et au développement de bout en bout de son successeur, après la décision de l'équipe d'abandonner l'ancien portail partenaires : une interface React/TypeScript, un backend-for-frontend en C#/.NET, une authentification via Auth0 et un modèle complet de gestion des droits d'accès, développés en grande partie en mob programming avec deux ingénieurs seniors. J'ai aussi mené une campagne de tests de charge avec Locust sur l'API partenaires et rédigé la décision d'architecture (ADR) sur le modèle de droits d'accès. À la fin du stage, le nouveau portail était en production, avec les premiers partenaires qui y soumettaient déjà des données réelles.",
      },
      {
        company: "Ampère (Renault Group)",
        role: "Data Engineer",
        location: "Aubevoye, France",
        period: "Avr.-août 2025",
        summary:
          "Ampère est la filiale 100 % électrique et software du Groupe Renault, créée en 2023 pour porter la transition du groupe vers une mobilité durable. Au sein de l'équipe ingénierie confort thermique, qui ne disposait d'aucun spécialiste data sur site, j'ai scrapé et consolidé des avis clients sur les véhicules électriques depuis des forums automobiles dans une dizaine de pays, pour compenser le manque de retours internes en dehors de la France et de l'Allemagne. J'ai ensuite construit un pipeline de classification NLP en Python (embeddings CamemBERT) pour repérer automatiquement les commentaires liés au confort thermique, en itérant sur des problèmes de surapprentissage et de déséquilibre des classes jusqu'à atteindre un F1-score de 0,92, puis prototypé des tableaux de bord Spotfire pour rendre ces résultats exploitables par des ingénieurs non techniques.",
      },
      {
        company: "Axibio",
        role: "Assistant ingénieur IoT",
        location: "Puteaux, France",
        period: "Janv. 2024",
        summary:
          "Axibio est une startup française de biotechnologie environnementale qui conçoit et exploite des points de collecte intelligents pour les biodéchets, utilisés par des restaurateurs et des collectivités. En tant qu'assistant ingénieur IoT, j'ai testé et préparé le matériel (capteurs, servomoteurs, boîtiers de contrôle d'accès) utilisé lors des installations, participé à la mise à jour d'une base de données partenaires, et pris part à une tournée de maintenance de trois jours sur le terrain.",
      },
      {
        company: "Exclusive Networks",
        role: "Stagiaire support cybersécurité",
        location: "Boulogne-Billancourt, France",
        period: "Déc. 2022-févr. 2023",
        summary:
          "Exclusive Networks est un distributeur mondial de solutions de cybersécurité, qui met en relation des éditeurs comme Fortinet ou Palo Alto Networks avec des revendeurs à travers le monde. En immersion dans l'équipe avant-vente et support technique, j'ai découvert les fondamentaux réseau et le cycle de vie d'une cyberattaque, et obtenu les trois premières certifications NSE de Fortinet.",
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
