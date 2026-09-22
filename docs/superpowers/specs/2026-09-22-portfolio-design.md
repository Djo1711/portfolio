# Portfolio perso — design v1

**Date :** 2026-09-22
**Auteur :** Geoffroy Boccon-Liaudet
**Source :** `Portfolio perso — plan de contenu et structure.pdf` (fourni par l'utilisateur) + CV (`CV_Geoffroy_Boccon-Liaudet RENOME.docx`)

## Objectif

Centraliser les 4 projets perso (GVVB, Metron-pricing, Rubik's Clock, Soirée Popcorn), actuellement dispersés en liens sur le CV, dans un site one-pager unique qui démontre :
- la capacité à mener un projet de bout en bout, seul (design → prod)
- la maîtrise infra/DevOps (self-hosted sur Hetzner : Docker, Coolify, Traefik, Cloudflare DNS)
- une vraie réflexion produit, pas juste une liste de technos

Portée de cette spec : **construire le site** (code + contenu + visuels placeholder). Le déploiement sur le VPS Hetzner/Coolify est explicitement hors scope — session séparée, avec accès VPS.

## Stack technique

Alignée sur `soiree-popcorn` (autre projet de l'utilisateur) pour zéro nouvel outil à apprendre et cohérence technique visible :

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS v4
- `motion` (Framer Motion) pour les animations
- `pnpm` comme gestionnaire de paquets
- Pas de dossier `src/` (racine `app/`, comme soiree-popcorn)
- Polices via `next/font` (Inter + Space Grotesk, auto-hébergées)
- Nouveau repo git séparé dans `portfolio/` (ce dossier), pas encore poussé sur GitHub

## Structure du site (one-pager)

Une seule page, sections dans l'ordre : Hero → About → Projects (+ encart Self-hosted infra) → Skills → Experience → Contact → Footer, précédées d'une Nav fixe.

## Internationalisation (FR/EN)

Le site est **bilingue avec un sélecteur** (toggle EN/FR dans la nav), sans routing par locale (pas de `/en` `/fr`) : une seule URL, le contenu bascule côté client.

- `content/types.ts` définit un type `SiteContent` (forme unique du contenu).
- `content/en.ts` et `content/fr.ts` implémentent ce type dans chaque langue (contenu ci-dessous).
- `lib/locale-context.tsx` : `LocaleProvider` (React context) + hook `useLocale()`. Langue initiale : `localStorage` si présent, sinon détection `navigator.language` (fr → fr, sinon en), persistée au choix utilisateur dans `localStorage`.
- Compromis assumé pour la v1 : une seule URL indexée (pas de `hreflang` séparé par langue) — acceptable pour un one-pager, réévaluable plus tard si le SEO multilingue devient un enjeu.

## Composants

- `Nav` — liens d'ancre (About, Projects, Skills, Experience, Contact), transparente sur le hero puis fond solide/blur au scroll ; toggle de langue EN/FR.
- `Hero` — plein viewport, fond dégradé (voir Direction visuelle), nom, titre, accroche, liens (GitHub, LinkedIn, mail, CV PDF), indicateur de scroll.
- `About` — 3-4 lignes de bio.
- `Projects` — grille de 4 `ProjectCard` (GVVB, Metron-pricing, Rubik's Clock, Soirée Popcorn).
- `ProjectCard` — props : titre, domaine (ex. `gvvb.fr`), problème résolu, stack (badges), angle, lien live, lien GitHub, illustration de fond (motif SVG par défaut, remplaçable par une vraie capture via une prop `image` optionnelle plus tard).
- `SelfHostedInfra` — encart à part (pas une carte projet parmi d'autres) avec un petit schéma d'archi SVG (Cloudflare DNS → Traefik → Docker → 4 apps) + texte.
- `Skills` — badges groupés par catégorie (Frontend, Backend, Testing, Cloud/DevOps, Data & AI).
- `Experience` — 2 blocs courts (Wakam, Renault Group) + lien vers le CV complet en PDF.
- `Contact` — mail (avec bouton copier), lien LinkedIn, pas de formulaire avec backend (YAGNI pour une v1).
- `Footer` — liens répétés, mention discrète "self-hosted on Hetzner".

## Direction visuelle (option "Bold gradient mesh / glass", validée par l'utilisateur sur maquette)

- Fond : dégradé profond violet/bleu marine (`#1a0b2e` → `#3b0764` → `#0c1d3e`), 2-3 taches de couleur floutées (rose/magenta `#f472b6`, cyan `#38bdf8`) qui dérivent lentement en continu (CSS keyframes), différentes par section pour éviter la monotonie.
- Cartes : glassmorphism — fond semi-transparent, `backdrop-filter: blur`, bordure fine claire.
- Typographie : Space Grotesk pour les titres, Inter pour le texte courant.
- Illustrations de fond par projet (motif SVG abstrait, décoratif, remplaçable) :
  - GVVB → motif lignes de terrain de volley
  - Metron-pricing → motif chandeliers financiers
  - Rubik's Clock → grille façon cube
  - Soirée Popcorn → motif pellicule de film

## Animations au scroll

Avec `motion` : chaque section/carte apparaît en fade-in + translation verticale (~24px) à l'entrée dans le viewport (`whileInView`, `once: true`). Taches de fond en dérive continue (CSS). Nav qui se solidifie au scroll (fond + blur au-delà d'un seuil). `prefers-reduced-motion: reduce` respecté : animations d'entrée réduites à un simple fade, dérive de fond désactivée.

## Perf/SEO

- Next.js Metadata API : title, description, Open Graph (image de preview LinkedIn correcte), `sitemap.xml`, `robots.txt`.
- Polices auto-hébergées via `next/font`, pas de requêtes de police externes au runtime.
- Illustrations en SVG inline (pas d'images lourdes à optimiser en v1).

## Déploiement (préparation seulement)

- `Dockerfile` multi-stage + `next.config.ts` avec `output: 'standalone'`, prêt pour Coolify, à l'image des autres projets de l'utilisateur.
- Aucune action de déploiement réelle (pas d'accès VPS/Coolify dans cette session).

## Vérification

Pas de suite de tests automatisés : site vitrine sans logique métier à tester. Vérification via navigateur (rendu, responsive, animations, liens, `prefers-reduced-motion`, contraste/lisibilité sur le fond dégradé, toggle de langue) avant de considérer une section terminée.

## Contenu (texte final, EN + FR)

### Nav

| Clé | EN | FR |
|---|---|---|
| about | About | À propos |
| projects | Projects | Projets |
| skills | Skills | Compétences |
| experience | Experience | Expérience |
| contact | Contact | Contact |

### Hero

- Nom : Geoffroy Boccon-Liaudet
- Titre — EN : "Software Engineer — Full Stack" · FR : "Ingénieur logiciel — Full Stack"
- Accroche — EN : "I build products end-to-end — and the infrastructure that runs them." · FR : "Je construis des produits de bout en bout — et l'infrastructure qui les fait tourner."
- Liens : GitHub (`github.com/Djo1711`), LinkedIn (`linkedin.com/in/geoffroy-boccon-liaudet`), mail (`gbliaudet@gmail.com`), CV PDF (`/cv-geoffroy-boccon-liaudet.pdf` — **tâche de contenu** : exporter le CV Word actuel en PDF et le placer dans `public/`, le PDF existant `CV/2024-2025 CV Geoffroy Boccon-Liaudet.pdf` n'est pas forcément à jour).

### About

- EN : "I'm a Full Stack Software Engineer, MSc in Data & AI from ECE Paris (2021–2026), with production experience at Wakam and Renault Group. I like owning problems end-to-end — from architecture decisions down to the infrastructure that keeps things running. Outside of client work, I ship and operate my own projects solo, in production, on my own servers."
- FR : "Ingénieur logiciel full stack, diplômé du Master Data & AI de l'ECE Paris (2021–2026), avec une expérience en production chez Wakam et Renault Group. J'aime prendre en charge un problème de bout en bout — des choix d'architecture jusqu'à l'infrastructure qui fait tourner le tout. En dehors du travail client, je développe et j'opère mes propres projets en solo, en production, sur mes propres serveurs."

### Projects

**GVVB — gvvb.fr**
- Problème — EN : "Garches Vaucresson Volley-Ball needed a way to manage member registrations, match results and club news — previously scattered across paper forms and a Facebook page." · FR : "Le club de volley Garches Vaucresson avait besoin de gérer les inscriptions, les résultats et les actus du club — auparavant éparpillés entre formulaires papier et page Facebook."
- Stack : Next.js, React
- Angle — EN : "In production, used by a real club — built in my role as team captain and board member." · FR : "En prod, utilisé par un vrai club — construit dans le cadre de mon rôle de capitaine d'équipe et membre du bureau."
- Liens : live `gvvb.fr`, GitHub (à compléter par l'utilisateur si le repo n'est pas public)

**Metron-pricing — metron-pricing.fr**
- Problème — EN : "Pricing and arbitrage detection on structured financial products is opaque to non-specialists — I built a tool that values them and flags mispricing, with a teaching module to explain the models." · FR : "La valorisation et la détection d'arbitrage sur les produits structurés restent opaques pour les non-spécialistes — j'ai construit un outil qui les valorise et repère les écarts de prix, avec un module pédagogique pour expliquer les modèles."
- Stack : FastAPI, React, Supabase, QuantLib, yfinance
- Angle — EN : "The most technical project — financial modeling meets a real product, a good showcase of depth." · FR : "Le projet le plus technique — modélisation financière et produit réel, bonne preuve de profondeur."

**Rubik's Clock — rubiksclock.fr**
- Problème — EN : "Speedcubers need a precise, distraction-free timer for the Rubik's Clock event — generic timers don't fit its specific inspection/timing rules." · FR : "Les speedcubeurs ont besoin d'un chronomètre précis et sans distraction pour l'épreuve Rubik's Clock — les chronomètres génériques ne collent pas à ses règles d'inspection/chronométrage."
- Stack : Next.js *(assomption — le plan de contenu laisse la stack vide ; à confirmer par l'utilisateur, changement mineur si besoin)*
- Angle — EN : "A playful project — shows range and that I enjoy coding beyond client work." · FR : "Un projet ludique — montre la diversité et le plaisir de coder en dehors du travail client."

**Soirée Popcorn — soireepopcorn.fr**
- Problème — EN : "Picking a movie as a group always turns into a 20-minute argument — this app lets 2–8 people swipe on films Tinder-style until the group gets a match." · FR : "Choisir un film à plusieurs se transforme toujours en 20 minutes de débat — cette appli permet à 2 à 8 personnes de swiper les films façon Tinder jusqu'à ce que le groupe trouve un match."
- Stack : Next.js
- Angle — EN : "A social/UX-driven project — shows product sense, not just engineering." · FR : "Un projet social/UX — montre le sens produit, pas seulement l'ingénierie."

### Self-hosted infrastructure (encart)

- EN : "In early 2026 I migrated all four projects off Vercel onto a self-managed Hetzner VPS. I run them with Docker and Coolify behind a Traefik reverse proxy, with DNS and edge protection through Cloudflare — provisioning, deploying, monitoring and operating everything solo, for four production apps. This portfolio itself runs on the same setup."
- FR : "Début 2026, j'ai migré mes quatre projets de Vercel vers un VPS Hetzner auto-géré. Je les fais tourner avec Docker et Coolify derrière un reverse proxy Traefik, avec le DNS et la protection en périphérie via Cloudflare — je provisionne, déploie, surveille et opère le tout en solo, pour quatre applications en production. Ce portfolio tourne lui-même sur la même infrastructure."

### Skills (badges par catégorie, depuis le CV)

- Frontend : React, Next.js, TypeScript, Tailwind, shadcn/ui, HTML/CSS
- Backend : C#/.NET, Python, FastAPI, SQL/NoSQL, PostgreSQL, Snowflake
- Testing/Tests : Vitest, React Testing Library, pytest, xUnit, SonarCloud
- Cloud/DevOps : Azure, GCP, Terraform, Docker, GitHub Actions, Datadog, Auth0
- Data & AI/IA : Prefect, pandas, scikit-learn, Power BI, Spotfire, Claude Code, Cursor, Dust

### Experience

**Wakam — Software Engineer** · Paris, France · Feb–Aug 2026 (6 mois)
- EN : "Built a brand-new B2B partner portal from scratch (React, C#/.NET, Python, Azure) in an agile team. Designed the architecture (Clean Architecture, CQRS), implemented multi-partner auth (Auth0, OAuth2/OIDC), and set up CI/CD monitoring — 6 partners migrated and onboarded."
- FR : "Développement complet d'un nouveau portail partenaires B2B (React, C#/.NET, Python, Azure) en équipe agile. Conception de l'architecture (Clean Architecture, CQRS), authentification multi-partenaires (Auth0, OAuth2/OIDC), mise en place du monitoring CI/CD — 6 partenaires migrés et intégrés."

**Renault Group — Data Engineer** · Aubevoye, France · Apr–Aug 2025 (4 mois)
- EN : "Web-scraped and analyzed worldwide customer reviews of electric vehicles using NLP (Python, pandas, scikit-learn) for Ampere, Renault's EV division."
- FR : "Extraction et analyse d'avis clients de véhicules électriques dans le monde via NLP (Python, pandas, scikit-learn), pour Ampere, la division véhicules électriques de Renault."

Lien CV complet — EN : "Download full CV (PDF)" · FR : "Télécharger le CV complet (PDF)"

### Contact

- EN : "Open to Software Engineer roles — let's talk." · FR : "Ouvert aux opportunités d'ingénieur logiciel — discutons."
- Mail : `gbliaudet@gmail.com` (bouton copier)
- LinkedIn : `linkedin.com/in/geoffroy-boccon-liaudet`

## Notes ouvertes (non bloquantes)

- Stack Rubik's Clock non précisée dans le plan de contenu source — Next.js assumé par cohérence, corrigible facilement.
- Lien GitHub public pour GVVB à confirmer (repo mentionné comme dossier de contenu, pas de repo de code trouvé sur ce Bureau — probablement hébergé ailleurs).
- Export CV en PDF à jour à placer dans `public/` (tâche manuelle, pas de génération automatique dans le scope de cette spec).
