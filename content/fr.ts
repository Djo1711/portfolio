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
    title: "Ingénieur Data & IA",
    tagline: "Jeune diplômé en ingénierie (Data & IA) - ce portfolio vous présente mes projets et mes compétences.",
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
      "Fraîchement diplômé de l'ECE Paris, majeure Data & IA. J'ai fait mes premières armes chez Renault Group, en data engineering, puis chez Wakam, en développement full stack. Je suis convaincu que le code à la main a de moins en moins d'avenir, l'IA en automatise déjà une bonne partie, et que ce qui compte vraiment, c'est de savoir faire les bons choix : comprendre la donnée, l'architecture, le produit. C'est ce qui m'oriente aujourd'hui vers un poste en data ou en IA, un secteur porteur. En dehors des missions, je code et j'héberge mes propres projets, jusqu'au serveur qui les fait tourner, par curiosité plus que par nécessité.",
  },
  projects: {
    heading: "Projets",
    intro: "Quelques projets perso que je code et j'héberge moi-même, et des projets de groupe faits pendant mes études.",
    items: [
      {
        id: "trouvetontaf",
        name: "TrouveTonTaf",
        domain: "github.com/Djo1711/trouvetontaf",
        problem:
          "J'ai lancé TrouveTonTaf pour organiser ma recherche d'emploi, apprendre Go par la pratique et progresser comme AI engineer. J'ai délégué le MVP (back, front) à l'IA pour me concentrer sur la partie agent : une boucle tool-use sur l'API Claude, écrite à la main et sans framework, pour comprendre chaque mécanisme.",
        stack: ["Go", "PostgreSQL + pgvector", "sqlc + goose", "templ + htmx", "API Claude", "Docker"],
        angle:
          "Le suivi des candidatures et la connexion Gmail (lecture seule) fonctionnent déjà. Prochaine étape : l'agent Gmail, puis un RAG pour recommander des offres et sourcer des lettres de motivation.",
        liveUrl: null,
        githubUrl: "https://github.com/Djo1711/trouvetontaf",
        status: "En cours",
      },
      {
        id: "gvvb",
        name: "GVVB",
        domain: "gvvb.fr",
        problem:
          "L'ancien site du club de volley Garches Vaucresson était vieux, mal fichu et pas clair. Je me suis porté volontaire pour tout refaire, du design au déploiement.",
        stack: ["Next.js", "React"],
        angle:
          "Je le garde à jour toute la saison, résultats, photos, actus, un peu comme le blog du club.",
        liveUrl: "https://gvvb.fr",
        githubUrl: null,
        logo: "/projects/logos/gvvb-logo.png",
      },
      {
        id: "metron-pricing",
        name: "Metron-pricing",
        domain: "metron-pricing.fr",
        problem:
          "Mon projet de fin d'études, fait à 6. La plupart de l'équipe était en finance et bossait sur les modèles de pricing et d'arbitrage, je me suis occupé du site, front et back.",
        stack: ["FastAPI", "React", "Supabase", "QuantLib", "yfinance"],
        angle: "Le projet le plus technique de la bande, et ma première vraie expérience de travail avec des gens qui ne codent pas.",
        liveUrl: "https://metron-pricing.fr",
        githubUrl: null,
        logo: "/projects/logos/metron-pricing-logo.png",
      },
      {
        id: "rubiks-clock",
        name: "Rubik's Clock",
        domain: "rubiksclock.fr",
        problem:
          "J'ai appris à résoudre le Rubik's Clock sur YouTube. Une fois la méthode en poche, j'ai voulu aller vite, mais avec une technique de débutant les chronos étaient mauvais. Je me suis plongé dans le speedcubing, algos, phases, techniques, et j'ai voulu me chronométrer sérieusement. D'où l'idée de ce site.",
        stack: ["Next.js"],
        angle: "Un chrono fait pour moi, avec les algos de complétion toujours sous la main.",
        liveUrl: "https://rubiksclock.fr",
        githubUrl: null,
        logo: "/projects/logos/rubiks-clock-logo.png",
      },
      {
        id: "soiree-popcorn",
        name: "Soirée Popcorn",
        domain: "soireepopcorn.fr",
        problem:
          "Choisir un film en famille, c'est toujours la même galère. L'idée de swiper façon Tinder trainait déjà à l'école et sur les réseaux, je me la suis appropriée pour m'entraîner, et découvrir au passage le plugin SuperPowers de Claude.",
        stack: ["Next.js"],
        angle: "Un projet simple côté data, mais surtout l'occasion de tester un nouvel outil plutôt que d'impressionner qui que ce soit.",
        liveUrl: "https://soireepopcorn.fr",
        githubUrl: null,
        logo: "/projects/logos/soiree-popcorn-logo.png",
      },
      {
        id: "travelai",
        name: "TravelAI",
        domain: "github.com/Djo1711/travelai",
        problem:
          "Projet d'école en binôme : un système de recommandation d'itinéraire qui s'adapte au budget et au temps disponible. Mon coéquipier a géré la donnée géospatiale (OSM, graphe des lieux), j'ai fait le modèle de recommandation, l'API et l'interface.",
        stack: ["PyTorch Geometric", "FastAPI", "Streamlit", "GeoPandas"],
        angle: "Mon premier vrai projet de ML : un Graph Attention Network entraîné pour recommander des lieux selon le contexte de l'utilisateur.",
        liveUrl: null,
        githubUrl: "https://github.com/Djo1711/travelai",
        logo: "/projects/logos/travelai-logo.png",
      },
      {
        id: "semantic-analysis",
        name: "Semantic Analysis",
        domain: "github.com/Djo1711/semantic-analysis-project-fork",
        problem:
          "Projet d'école en groupe : un outil qui lit les réponses en texte libre d'un utilisateur et lui recommande un métier et ses compétences clés. Je me suis concentré sur le moteur sémantique : des embeddings SBERT combinés à du TF-IDF pour scorer la proximité avec chaque compétence.",
        stack: ["Sentence-BERT", "scikit-learn", "Streamlit"],
        angle: "Ma première vraie plongée en NLP : comparer du texte libre à une base de compétences via des embeddings de phrases.",
        liveUrl: null,
        githubUrl: "https://github.com/Djo1711/semantic-analysis-project-fork",
        logo: "/projects/logos/semantic-analysis-logo.png",
      },
      {
        id: "imdb-kafka",
        name: "IMDB + Kafka",
        domain: "github.com/Djo1711/imdb-kafka-bigdata",
        problem:
          "Projet d'école en groupe : analyse du dataset IMDB (plusieurs millions de films et de personnes), plus un pipeline Kafka qui streame en temps réel les modifications Wikipedia sur des films et acteurs populaires pour repérer les pics d'activité.",
        stack: ["Pandas", "Apache Kafka", "Docker"],
        angle: "Ma première incursion dans le vrai Big Data : traiter des gros datasets et du temps réel avec les mêmes outils qu'en prod.",
        liveUrl: null,
        logo: "/projects/logos/imdb-kafka-logo.png",
        githubUrl: "https://github.com/Djo1711/imdb-kafka-bigdata",
      },
    ],
  },
  infra: {
    heading: "Infrastructure self-hosted",
    body:
      "Je faisais tourner tout ça gratuitement sur Vercel, jusqu'à ce que la curiosité prenne le dessus : je voulais mes propres noms de domaine. Avec Claude à mes côtés, j'ai monté mon infra moi-même, Cloudflare, Traefik, Docker, Coolify, sur un VPS Hetzner. Je provisionne, déploie et surveille tout ça en solo, et ce portfolio tourne sur la même stack.",
  },
  skills: {
    heading: "Compétences",
    groups: [
      {
        category: "Data & IA",
        items: ["Prefect", "pandas", "scikit-learn", "Power BI", "Spotfire", "Claude Code", "Cursor", "Dust"],
      },
      { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind", "shadcn/ui", "HTML/CSS"] },
      { category: "Backend", items: ["C#/.NET", "Python", "FastAPI", "SQL/NoSQL", "PostgreSQL", "Snowflake"] },
      { category: "Tests", items: ["Vitest", "React Testing Library", "pytest", "xUnit", "SonarCloud"] },
      {
        category: "Cloud/DevOps",
        items: ["Azure", "GCP", "Terraform", "Docker", "GitHub Actions", "Datadog", "Auth0"],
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
    body: "Ouvert aux opportunités en data / IA. Venez discuter.",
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
