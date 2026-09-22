# Portfolio Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a one-page bilingual (EN/FR) portfolio site for Geoffroy Boccon-Liaudet, showcasing 4 personal projects and self-hosted infrastructure, with a dark gradient-mesh/glassmorphism visual style and scroll animations.

**Architecture:** Next.js 15 App Router site, single route (`/`), composed of section components that all read from a typed bilingual content layer (`content/en.ts` / `content/fr.ts`) via a client-side `LocaleProvider`. No backend, no database, no automated test suite — this is a static, presentational site; verification is via `pnpm build` (type/compile correctness) and manual browser checks (visual/behavioral correctness) at the end of every task.

**Tech Stack:** Next.js 15, React 19, TypeScript, Tailwind CSS v4, `motion` (Framer Motion) for scroll animations, `pnpm`.

**Spec:** `docs/superpowers/specs/2026-09-22-portfolio-design.md`

## Global Constraints

- No `src/` directory — `app/`, `components/`, `content/`, `lib/` all live at the project root (matches the `soiree-popcorn` project's convention).
- No automated test suite. Every task's "test" step is `pnpm build` (or `pnpm dev` + browser check) — never write unit tests for these components.
- Bilingual FR/EN via a client-side toggle only — no `/en`/`/fr` routes, no `next-intl`. Single URL, locale kept in React context + `localStorage`.
- Deployment (Coolify, DNS, VPS access) is out of scope. Only a `Dockerfile` is prepared, never actually deployed, in this plan.
- Design tokens (exact values, do not change): `--color-bg-void: #1a0b2e`, `--color-bg-purple: #3b0764`, `--color-bg-deep: #0c1d3e`, `--color-accent-pink: #f472b6`, `--color-accent-cyan: #38bdf8`. Fonts: Space Grotesk (`font-display`) for headings, Inter (`font-sans`) for body text.
- `motion` package import path is `motion/react` (e.g. `import { motion } from "motion/react"`), not `framer-motion`.
- GitHub links for individual projects are `null` in the content data (only the GVVB README/plan mentioned a repo, and the one confirmed repo — soiree-popcorn — is private per its own `HANDOVER.md`). `ProjectCard` must hide the GitHub button when `githubUrl` is `null` rather than rendering a dead/private link. The user can fill in real URLs later by editing `content/en.ts`/`content/fr.ts`.

---

## File Structure

```
portfolio/
  app/
    layout.tsx          — fonts, metadata, LocaleProvider wrapper
    page.tsx             — assembles all sections
    globals.css           — Tailwind import, design tokens, gradient bg, keyframes
    sitemap.ts             — sitemap.xml
    robots.ts               — robots.txt
  components/
    nav.tsx
    language-toggle.tsx
    hero.tsx
    gradient-background.tsx
    scroll-reveal.tsx
    about.tsx
    project-card.tsx
    project-illustration.tsx
    projects.tsx
    infra-diagram.tsx
    self-hosted-infra.tsx
    skills.tsx
    experience.tsx
    contact.tsx
    footer.tsx
  content/
    types.ts               — SiteContent type
    en.ts
    fr.ts
    index.ts                 — getContent(locale)
  lib/
    locale-context.tsx        — LocaleProvider + useLocale()
  .claude/
    launch.json                — dev server config for browser preview
  Dockerfile
  .dockerignore
  next.config.ts
  package.json
  tsconfig.json
  postcss.config.mjs
  eslint.config.mjs
```

---

### Task 1: Project scaffold

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `.claude/launch.json`

**Interfaces:**
- Produces: a running Next.js dev server at `http://localhost:3000` rendering a placeholder page. `@/*` import alias resolves to the project root.

- [ ] **Step 1: Create `package.json`**

```json
{
  "name": "portfolio",
  "version": "0.1.0",
  "private": true,
  "packageManager": "pnpm@10.34.5",
  "type": "module",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint ."
  },
  "dependencies": {
    "motion": "^13.1.0",
    "next": "^15.1.0",
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@eslint/eslintrc": "^3.2.0",
    "@tailwindcss/postcss": "^4.0.0",
    "@types/node": "^22.0.0",
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "eslint": "^9.18.0",
    "eslint-config-next": "^15.1.0",
    "tailwindcss": "^4.0.0",
    "typescript": "^5.7.0"
  }
}
```

- [ ] **Step 2: Create `tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }],
    "paths": { "@/*": ["./*"] }
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  "exclude": ["node_modules"]
}
```

- [ ] **Step 3: Create `next.config.ts`**

```ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
};

export default nextConfig;
```

- [ ] **Step 4: Create `postcss.config.mjs`**

```js
const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
```

- [ ] **Step 5: Create `eslint.config.mjs`**

```js
import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [...compat.extends("next/core-web-vitals", "next/typescript")];

export default eslintConfig;
```

- [ ] **Step 6: Create `app/globals.css`** (minimal for now, extended in Task 3)

```css
@import "tailwindcss";

html {
  scroll-behavior: smooth;
}
```

- [ ] **Step 7: Create `app/layout.tsx`** (minimal for now, extended in Task 3 and Task 13)

```tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Geoffroy Boccon-Liaudet — Software Engineer",
  description: "Full Stack Software Engineer portfolio.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```

- [ ] **Step 8: Create `app/page.tsx`** (placeholder, replaced in Task 13)

```tsx
export default function Home() {
  return <main className="p-8 text-white">Hello</main>;
}
```

- [ ] **Step 9: Create `.claude/launch.json`** so the dev server can be previewed with the browser tool

```json
{
  "version": "0.0.1",
  "configurations": [
    {
      "name": "portfolio-dev",
      "runtimeExecutable": "pnpm",
      "runtimeArgs": ["dev"],
      "port": 3000
    }
  ]
}
```

- [ ] **Step 10: Install dependencies**

Run: `pnpm install`
Expected: installs without errors, creates `node_modules/` and `pnpm-lock.yaml`.

- [ ] **Step 11: Verify the dev server boots**

Start the server with the browser tool (`preview_start` with `{name: "portfolio-dev"}`) and confirm the page at `http://localhost:3000` renders the text "Hello" with no console errors.

- [ ] **Step 12: Commit**

```bash
git add package.json pnpm-lock.yaml tsconfig.json next.config.ts postcss.config.mjs eslint.config.mjs app next-env.d.ts .claude
git commit -m "chore: scaffold Next.js project"
```

---

### Task 2: Content layer and locale context

**Files:**
- Create: `content/types.ts`, `content/en.ts`, `content/fr.ts`, `content/index.ts`, `lib/locale-context.tsx`
- Modify: `app/layout.tsx`, `app/page.tsx`

**Interfaces:**
- Consumes: nothing from prior tasks.
- Produces: `SiteContent` type (`content/types.ts`), `getContent(locale: "en" | "fr"): SiteContent` (`content/index.ts`), `LocaleProvider` component and `useLocale(): { locale: "en" | "fr"; setLocale: (l: "en" | "fr") => void; content: SiteContent }` hook (`lib/locale-context.tsx`). Every later section component calls `useLocale()` to read `content`.

- [ ] **Step 1: Create `content/types.ts`**

```ts
export interface NavContent {
  about: string;
  projects: string;
  skills: string;
  experience: string;
  contact: string;
}

export interface HeroContent {
  name: string;
  title: string;
  tagline: string;
  githubUrl: string;
  githubLabel: string;
  linkedinUrl: string;
  linkedinLabel: string;
  email: string;
  cvUrl: string;
  cvLabel: string;
  scrollHint: string;
}

export interface AboutContent {
  heading: string;
  body: string;
}

export interface ProjectContent {
  id: string;
  name: string;
  domain: string;
  problem: string;
  stack: string[];
  angle: string;
  liveUrl: string;
  githubUrl: string | null;
}

export interface ProjectsContent {
  heading: string;
  intro: string;
  items: ProjectContent[];
}

export interface InfraContent {
  heading: string;
  body: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface SkillsContent {
  heading: string;
  groups: SkillGroup[];
}

export interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  period: string;
  summary: string;
}

export interface ExperienceContent {
  heading: string;
  items: ExperienceItem[];
  cvUrl: string;
  cvLabel: string;
}

export interface ContactContent {
  heading: string;
  body: string;
  email: string;
  copyLabel: string;
  copiedLabel: string;
  linkedinUrl: string;
  linkedinLabel: string;
}

export interface FooterContent {
  infraNote: string;
}

export type Locale = "en" | "fr";

export interface SiteContent {
  locale: Locale;
  nav: NavContent;
  hero: HeroContent;
  about: AboutContent;
  projects: ProjectsContent;
  infra: InfraContent;
  skills: SkillsContent;
  experience: ExperienceContent;
  contact: ContactContent;
  footer: FooterContent;
}
```

- [ ] **Step 2: Create `content/en.ts`**

```ts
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
    title: "Software Engineer — Full Stack",
    tagline: "I build products end-to-end — and the infrastructure that runs them.",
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
      "I'm a Full Stack Software Engineer, MSc in Data & AI from ECE Paris (2021–2026), with production experience at Wakam and Renault Group. I like owning problems end-to-end — from architecture decisions down to the infrastructure that keeps things running. Outside of client work, I ship and operate my own projects solo, in production, on my own servers.",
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
          "Garches Vaucresson Volley-Ball needed a way to manage member registrations, match results and club news — previously scattered across paper forms and a Facebook page.",
        stack: ["Next.js", "React"],
        angle: "In production, used by a real club — built in my role as team captain and board member.",
        liveUrl: "https://gvvb.fr",
        githubUrl: null,
      },
      {
        id: "metron-pricing",
        name: "Metron-pricing",
        domain: "metron-pricing.fr",
        problem:
          "Pricing and arbitrage detection on structured financial products is opaque to non-specialists — I built a tool that values them and flags mispricing, with a teaching module to explain the models.",
        stack: ["FastAPI", "React", "Supabase", "QuantLib", "yfinance"],
        angle: "The most technical project — financial modeling meets a real product, a good showcase of depth.",
        liveUrl: "https://metron-pricing.fr",
        githubUrl: null,
      },
      {
        id: "rubiks-clock",
        name: "Rubik's Clock",
        domain: "rubiksclock.fr",
        problem:
          "Speedcubers need a precise, distraction-free timer for the Rubik's Clock event — generic timers don't fit its specific inspection/timing rules.",
        stack: ["Next.js"],
        angle: "A playful project — shows range and that I enjoy coding beyond client work.",
        liveUrl: "https://rubiksclock.fr",
        githubUrl: null,
      },
      {
        id: "soiree-popcorn",
        name: "Soirée Popcorn",
        domain: "soireepopcorn.fr",
        problem:
          "Picking a movie as a group always turns into a 20-minute argument — this app lets 2–8 people swipe on films Tinder-style until the group gets a match.",
        stack: ["Next.js"],
        angle: "A social/UX-driven project — shows product sense, not just engineering.",
        liveUrl: "https://soireepopcorn.fr",
        githubUrl: null,
      },
    ],
  },
  infra: {
    heading: "Self-hosted infrastructure",
    body:
      "In early 2026 I migrated all four projects off Vercel onto a self-managed Hetzner VPS. I run them with Docker and Coolify behind a Traefik reverse proxy, with DNS and edge protection through Cloudflare — provisioning, deploying, monitoring and operating everything solo, for four production apps. This portfolio itself runs on the same setup.",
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
        period: "Feb–Aug 2026",
        summary:
          "Built a brand-new B2B partner portal from scratch (React, C#/.NET, Python, Azure) in an agile team. Designed the architecture (Clean Architecture, CQRS), implemented multi-partner auth (Auth0, OAuth2/OIDC), and set up CI/CD monitoring — 6 partners migrated and onboarded.",
      },
      {
        company: "Renault Group",
        role: "Data Engineer",
        location: "Aubevoye, France",
        period: "Apr–Aug 2025",
        summary:
          "Web-scraped and analyzed worldwide customer reviews of electric vehicles using NLP (Python, pandas, scikit-learn) for Ampere, Renault's EV division.",
      },
    ],
    cvUrl: "/cv-geoffroy-boccon-liaudet.pdf",
    cvLabel: "Download full CV (PDF)",
  },
  contact: {
    heading: "Contact",
    body: "Open to Software Engineer roles — let's talk.",
    email: "gbliaudet@gmail.com",
    copyLabel: "Copy email",
    copiedLabel: "Copied!",
    linkedinUrl: "https://www.linkedin.com/in/geoffroy-boccon-liaudet",
    linkedinLabel: "LinkedIn",
  },
  footer: {
    infraNote: "Designed, built and self-hosted solo — Docker, Coolify, Traefik, Cloudflare, on a Hetzner VPS.",
  },
};
```

- [ ] **Step 3: Create `content/fr.ts`**

```ts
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
    title: "Ingénieur logiciel — Full Stack",
    tagline: "Je construis des produits de bout en bout — et l'infrastructure qui les fait tourner.",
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
      "Ingénieur logiciel full stack, diplômé du Master Data & AI de l'ECE Paris (2021–2026), avec une expérience en production chez Wakam et Renault Group. J'aime prendre en charge un problème de bout en bout — des choix d'architecture jusqu'à l'infrastructure qui fait tourner le tout. En dehors du travail client, je développe et j'opère mes propres projets en solo, en production, sur mes propres serveurs.",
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
          "Le club de volley Garches Vaucresson avait besoin de gérer les inscriptions, les résultats et les actus du club — auparavant éparpillés entre formulaires papier et page Facebook.",
        stack: ["Next.js", "React"],
        angle:
          "En prod, utilisé par un vrai club — construit dans le cadre de mon rôle de capitaine d'équipe et membre du bureau.",
        liveUrl: "https://gvvb.fr",
        githubUrl: null,
      },
      {
        id: "metron-pricing",
        name: "Metron-pricing",
        domain: "metron-pricing.fr",
        problem:
          "La valorisation et la détection d'arbitrage sur les produits structurés restent opaques pour les non-spécialistes — j'ai construit un outil qui les valorise et repère les écarts de prix, avec un module pédagogique pour expliquer les modèles.",
        stack: ["FastAPI", "React", "Supabase", "QuantLib", "yfinance"],
        angle: "Le projet le plus technique — modélisation financière et produit réel, bonne preuve de profondeur.",
        liveUrl: "https://metron-pricing.fr",
        githubUrl: null,
      },
      {
        id: "rubiks-clock",
        name: "Rubik's Clock",
        domain: "rubiksclock.fr",
        problem:
          "Les speedcubeurs ont besoin d'un chronomètre précis et sans distraction pour l'épreuve Rubik's Clock — les chronomètres génériques ne collent pas à ses règles d'inspection/chronométrage.",
        stack: ["Next.js"],
        angle: "Un projet ludique — montre la diversité et le plaisir de coder en dehors du travail client.",
        liveUrl: "https://rubiksclock.fr",
        githubUrl: null,
      },
      {
        id: "soiree-popcorn",
        name: "Soirée Popcorn",
        domain: "soireepopcorn.fr",
        problem:
          "Choisir un film à plusieurs se transforme toujours en 20 minutes de débat — cette appli permet à 2 à 8 personnes de swiper les films façon Tinder jusqu'à ce que le groupe trouve un match.",
        stack: ["Next.js"],
        angle: "Un projet social/UX — montre le sens produit, pas seulement l'ingénierie.",
        liveUrl: "https://soireepopcorn.fr",
        githubUrl: null,
      },
    ],
  },
  infra: {
    heading: "Infrastructure self-hosted",
    body:
      "Début 2026, j'ai migré mes quatre projets de Vercel vers un VPS Hetzner auto-géré. Je les fais tourner avec Docker et Coolify derrière un reverse proxy Traefik, avec le DNS et la protection en périphérie via Cloudflare — je provisionne, déploie, surveille et opère le tout en solo, pour quatre applications en production. Ce portfolio tourne lui-même sur la même infrastructure.",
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
        period: "Fév.–août 2026",
        summary:
          "Développement complet d'un nouveau portail partenaires B2B (React, C#/.NET, Python, Azure) en équipe agile. Conception de l'architecture (Clean Architecture, CQRS), authentification multi-partenaires (Auth0, OAuth2/OIDC), mise en place du monitoring CI/CD — 6 partenaires migrés et intégrés.",
      },
      {
        company: "Renault Group",
        role: "Data Engineer",
        location: "Aubevoye, France",
        period: "Avr.–août 2025",
        summary:
          "Extraction et analyse d'avis clients de véhicules électriques dans le monde via NLP (Python, pandas, scikit-learn), pour Ampere, la division véhicules électriques de Renault.",
      },
    ],
    cvUrl: "/cv-geoffroy-boccon-liaudet.pdf",
    cvLabel: "Télécharger le CV complet (PDF)",
  },
  contact: {
    heading: "Contact",
    body: "Ouvert aux opportunités d'ingénieur logiciel — discutons.",
    email: "gbliaudet@gmail.com",
    copyLabel: "Copier l'e-mail",
    copiedLabel: "Copié !",
    linkedinUrl: "https://www.linkedin.com/in/geoffroy-boccon-liaudet",
    linkedinLabel: "LinkedIn",
  },
  footer: {
    infraNote: "Conçu, développé et self-hosted en solo — Docker, Coolify, Traefik, Cloudflare, sur un VPS Hetzner.",
  },
};
```

- [ ] **Step 4: Create `content/index.ts`**

```ts
import { en } from "./en";
import { fr } from "./fr";
import type { Locale, SiteContent } from "./types";

export const contentByLocale: Record<Locale, SiteContent> = { en, fr };

export function getContent(locale: Locale): SiteContent {
  return contentByLocale[locale];
}
```

- [ ] **Step 5: Create `lib/locale-context.tsx`**

```tsx
"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getContent } from "@/content";
import type { Locale, SiteContent } from "@/content/types";

interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  content: SiteContent;
}

const LocaleContext = createContext<LocaleContextValue | null>(null);
const STORAGE_KEY = "portfolio-locale";

function detectInitialLocale(): Locale {
  if (typeof window === "undefined") return "en";
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === "en" || stored === "fr") return stored;
  return window.navigator.language.toLowerCase().startsWith("fr") ? "fr" : "en";
}

export function LocaleProvider({ children }: { children: ReactNode }) {
  // Server render always starts "en" to avoid a hydration mismatch; the
  // effect below switches to the stored/detected locale right after mount,
  // which may cause a brief flash to the detected language. Accepted for v1.
  const [locale, setLocaleState] = useState<Locale>("en");

  useEffect(() => {
    setLocaleState(detectInitialLocale());
  }, []);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    window.localStorage.setItem(STORAGE_KEY, next);
  };

  const content = useMemo(() => getContent(locale), [locale]);

  return (
    <LocaleContext.Provider value={{ locale, setLocale, content }}>
      {children}
    </LocaleContext.Provider>
  );
}

export function useLocale(): LocaleContextValue {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useLocale must be used within a LocaleProvider");
  return ctx;
}
```

- [ ] **Step 6: Wire `LocaleProvider` into `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { LocaleProvider } from "@/lib/locale-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "Geoffroy Boccon-Liaudet — Software Engineer",
  description: "Full Stack Software Engineer portfolio.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 7: Temporarily prove the wiring in `app/page.tsx`** (this file is replaced wholesale in Task 13)

```tsx
"use client";

import { useLocale } from "@/lib/locale-context";

export default function Home() {
  const { content } = useLocale();
  return <main className="p-8 text-white">{content.hero.name}</main>;
}
```

- [ ] **Step 8: Verify**

Run: `pnpm build`
Expected: build succeeds with no type errors.

Open the preview (`preview_start` with `{name: "portfolio-dev"}` if not already running, else reload) and confirm the page renders "Geoffroy Boccon-Liaudet".

- [ ] **Step 9: Commit**

```bash
git add content lib app/layout.tsx app/page.tsx
git commit -m "feat: add bilingual content layer and locale context"
```

---

### Task 3: Design tokens, fonts, and gradient background

**Files:**
- Modify: `app/globals.css`, `app/layout.tsx`
- Create: `components/gradient-background.tsx`

**Interfaces:**
- Consumes: nothing new.
- Produces: Tailwind utilities `bg-bg-void`, `bg-bg-purple`, `bg-bg-deep`, `bg-accent-pink`, `bg-accent-cyan`, `text-accent-pink`, `text-accent-cyan` (and `/opacity` variants), `font-display`, `font-sans`, `animate-blob-drift`, `animate-blob-drift-reverse`. `<GradientBackground variant?: "default" | "reverse" />` component, absolutely positioned, requires a `relative overflow-hidden` ancestor.

- [ ] **Step 1: Replace `app/globals.css`**

```css
@import "tailwindcss";

@theme {
  --color-bg-void: #1a0b2e;
  --color-bg-purple: #3b0764;
  --color-bg-deep: #0c1d3e;
  --color-accent-pink: #f472b6;
  --color-accent-cyan: #38bdf8;
  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
  --font-display: var(--font-space-grotesk), var(--font-sans);
  --animate-blob-drift: blob-drift 18s ease-in-out infinite;
  --animate-blob-drift-reverse: blob-drift-reverse 22s ease-in-out infinite;
}

html {
  scroll-behavior: smooth;
}

body {
  background: linear-gradient(
    180deg,
    var(--color-bg-void) 0%,
    var(--color-bg-purple) 45%,
    var(--color-bg-deep) 100%
  );
  background-attachment: fixed;
  color: #f5f3ff;
}

a:focus-visible,
button:focus-visible {
  outline: 2px solid var(--color-accent-cyan);
  outline-offset: 3px;
  border-radius: 4px;
}

@keyframes blob-drift {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(40px, 30px) scale(1.08);
  }
}

@keyframes blob-drift-reverse {
  0%,
  100% {
    transform: translate(0, 0) scale(1);
  }
  50% {
    transform: translate(-30px, -40px) scale(1.05);
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }
}
```

- [ ] **Step 2: Add fonts in `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { LocaleProvider } from "@/lib/locale-context";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "Geoffroy Boccon-Liaudet — Software Engineer",
  description: "Full Stack Software Engineer portfolio.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Create `components/gradient-background.tsx`**

```tsx
export function GradientBackground({
  variant = "default",
}: {
  variant?: "default" | "reverse";
}) {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className={`absolute h-[420px] w-[420px] rounded-full bg-accent-pink/40 blur-[100px] motion-safe:animate-blob-drift ${
          variant === "reverse" ? "right-[-120px] top-[-80px]" : "left-[-100px] top-[-60px]"
        }`}
      />
      <div
        className={`absolute h-[380px] w-[380px] rounded-full bg-accent-cyan/35 blur-[100px] motion-safe:animate-blob-drift-reverse ${
          variant === "reverse" ? "left-[-80px] bottom-[-100px]" : "right-[-60px] bottom-[-80px]"
        }`}
      />
    </div>
  );
}
```

- [ ] **Step 4: Verify**

Modify `app/page.tsx` temporarily to wrap the text in `<div className="relative min-h-screen overflow-hidden"><GradientBackground />...</div>`, run `pnpm build`, then reload the preview and confirm: dark violet-to-blue gradient body background, two blurred pink/cyan blobs, no horizontal scrollbar. Screenshot it.

- [ ] **Step 5: Commit**

```bash
git add app/globals.css app/layout.tsx components/gradient-background.tsx app/page.tsx
git commit -m "feat: add design tokens, fonts and gradient background"
```

---

### Task 4: Scroll-reveal animation primitive

**Files:**
- Create: `components/scroll-reveal.tsx`

**Interfaces:**
- Consumes: `motion` package (installed in Task 1).
- Produces: `<ScrollReveal delay?: number className?: string>{children}</ScrollReveal>` — every later section wraps its content in this to get the fade-in-on-scroll behavior.

- [ ] **Step 1: Create `components/scroll-reveal.tsx`**

```tsx
"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

export function ScrollReveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
```

- [ ] **Step 2: Verify**

Temporarily wrap the placeholder text in `app/page.tsx` with `<ScrollReveal>...</ScrollReveal>` inside a tall spacer (`<div className="h-[150vh]" />` before it) so it starts off-screen. Run `pnpm build`, reload the preview, scroll down, and confirm the text fades in and shifts up as it enters the viewport (screenshot before/after scrolling).

- [ ] **Step 3: Commit**

```bash
git add components/scroll-reveal.tsx app/page.tsx
git commit -m "feat: add ScrollReveal animation primitive"
```

---

### Task 5: Navigation bar with language toggle

**Files:**
- Create: `components/language-toggle.tsx`, `components/nav.tsx`

**Interfaces:**
- Consumes: `useLocale()` from `lib/locale-context.tsx` (Task 2).
- Produces: `<Nav />`, rendered once at the top of `app/page.tsx` in Task 13. Expects anchor targets `#about`, `#projects`, `#skills`, `#experience`, `#contact` and `#top` to exist elsewhere on the page (added in Tasks 6–12).

- [ ] **Step 1: Create `components/language-toggle.tsx`**

```tsx
"use client";

import { useLocale } from "@/lib/locale-context";

export function LanguageToggle() {
  const { locale, setLocale } = useLocale();

  return (
    <div className="flex items-center gap-1 rounded-full border border-white/15 bg-white/5 p-1 text-xs">
      {(["en", "fr"] as const).map((code) => (
        <button
          key={code}
          type="button"
          onClick={() => setLocale(code)}
          aria-pressed={locale === code}
          className={`rounded-full px-2.5 py-1 uppercase tracking-wide transition-colors ${
            locale === code ? "bg-white/20 text-white" : "text-white/60 hover:text-white"
          }`}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
```

- [ ] **Step 2: Create `components/nav.tsx`**

```tsx
"use client";

import { useEffect, useState } from "react";
import { useLocale } from "@/lib/locale-context";
import { LanguageToggle } from "./language-toggle";

const SECTIONS = [
  { id: "about", key: "about" },
  { id: "projects", key: "projects" },
  { id: "skills", key: "skills" },
  { id: "experience", key: "experience" },
  { id: "contact", key: "contact" },
] as const;

export function Nav() {
  const { content } = useLocale();
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 64);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solid ? "border-b border-white/10 bg-bg-void/80 backdrop-blur-md" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-6 py-4">
        <a href="#top" className="font-display text-sm font-semibold text-white">
          GBL
        </a>
        <ul className="flex items-center gap-4 overflow-x-auto text-xs text-white/80 sm:gap-6 sm:text-sm">
          {SECTIONS.map((section) => (
            <li key={section.id} className="shrink-0">
              <a href={`#${section.id}`} className="transition-colors hover:text-white">
                {content.nav[section.key]}
              </a>
            </li>
          ))}
        </ul>
        <LanguageToggle />
      </nav>
    </header>
  );
}
```

- [ ] **Step 3: Verify**

Temporarily render `<Nav />` above the placeholder content in `app/page.tsx`. Run `pnpm build`, reload the preview:
- Screenshot at the top of the page: nav background transparent.
- Scroll down 100px, screenshot: nav background solid/blurred.
- Click the "FR" toggle, `read_page` to confirm nav labels switch to "À propos", "Projets", etc.
- Resize to mobile (375px) and confirm the nav row doesn't force page-wide horizontal scroll (it may scroll internally).

- [ ] **Step 4: Commit**

```bash
git add components/language-toggle.tsx components/nav.tsx app/page.tsx
git commit -m "feat: add nav with scroll-solid background and language toggle"
```

---

### Task 6: Hero section

**Files:**
- Create: `components/hero.tsx`

**Interfaces:**
- Consumes: `useLocale()` (Task 2), `<GradientBackground />` (Task 3).
- Produces: `<Hero />` with `id="top"`, the page's scroll anchor for the nav logo link.

- [ ] **Step 1: Create `components/hero.tsx`**

```tsx
"use client";

import { useLocale } from "@/lib/locale-context";
import { GradientBackground } from "./gradient-background";

export function Hero() {
  const { content } = useLocale();
  const { hero } = content;

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      <GradientBackground />
      <div className="relative z-10 max-w-2xl rounded-3xl border border-white/10 bg-white/5 px-8 py-10 backdrop-blur-xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent-cyan">{hero.title}</p>
        <h1 className="mt-4 font-display text-4xl font-bold text-white sm:text-5xl">{hero.name}</h1>
        <p className="mt-4 text-base text-white/75 sm:text-lg">{hero.tagline}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
          <a
            href={hero.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/20 px-4 py-2 text-white/90 transition-colors hover:bg-white/10"
          >
            {hero.githubLabel}
          </a>
          <a
            href={hero.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/20 px-4 py-2 text-white/90 transition-colors hover:bg-white/10"
          >
            {hero.linkedinLabel}
          </a>
          <a
            href={`mailto:${hero.email}`}
            className="rounded-full border border-white/20 px-4 py-2 text-white/90 transition-colors hover:bg-white/10"
          >
            {hero.email}
          </a>
          <a
            href={hero.cvUrl}
            className="rounded-full bg-accent-pink px-4 py-2 font-medium text-white transition-opacity hover:opacity-90"
          >
            {hero.cvLabel}
          </a>
        </div>
      </div>
      <p className="absolute bottom-8 text-xs uppercase tracking-widest text-white/50">{hero.scrollHint}</p>
    </section>
  );
}
```

- [ ] **Step 2: Verify**

Replace the placeholder body of `app/page.tsx` with `<><Nav /><Hero /></>`. Run `pnpm build`, reload the preview, screenshot the full hero (should fill the viewport). Confirm name/title/tagline render, the 4 links are present and point to the right places (`read_page`), and toggling language updates the title/tagline text.

- [ ] **Step 3: Commit**

```bash
git add components/hero.tsx app/page.tsx
git commit -m "feat: add hero section"
```

---

### Task 7: About section

**Files:**
- Create: `components/about.tsx`

**Interfaces:**
- Consumes: `useLocale()` (Task 2), `<ScrollReveal>` (Task 4).
- Produces: `<About />` with `id="about"`.

- [ ] **Step 1: Create `components/about.tsx`**

```tsx
"use client";

import { useLocale } from "@/lib/locale-context";
import { ScrollReveal } from "./scroll-reveal";

export function About() {
  const { content } = useLocale();

  return (
    <section id="about" className="relative mx-auto max-w-3xl px-6 py-24">
      <ScrollReveal>
        <h2 className="font-display text-2xl font-semibold text-white">{content.about.heading}</h2>
        <p className="mt-4 text-base leading-relaxed text-white/75">{content.about.body}</p>
      </ScrollReveal>
    </section>
  );
}
```

- [ ] **Step 2: Verify**

Add `<About />` after `<Hero />` in `app/page.tsx`. Run `pnpm build`, reload, scroll to the About section, confirm the fade-in-on-scroll and the bio text (and that it updates on language toggle).

- [ ] **Step 3: Commit**

```bash
git add components/about.tsx app/page.tsx
git commit -m "feat: add about section"
```

---

### Task 8: Projects section

**Files:**
- Create: `components/project-illustration.tsx`, `components/project-card.tsx`, `components/projects.tsx`

**Interfaces:**
- Consumes: `useLocale()` (Task 2), `<ScrollReveal>` (Task 4), `ProjectContent` type (Task 2).
- Produces: `<Projects />` with `id="projects"`, rendering one `<ProjectCard project={ProjectContent} />` per item in `content.projects.items`.

- [ ] **Step 1: Create `components/project-illustration.tsx`**

```tsx
const PATTERNS: Record<string, JSX.Element> = {
  gvvb: (
    <svg viewBox="0 0 200 120" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <line x1="0" y1="60" x2="200" y2="60" stroke="currentColor" strokeWidth="1.5" />
      <line x1="100" y1="0" x2="100" y2="120" stroke="currentColor" strokeWidth="1.5" />
      <rect x="10" y="10" width="180" height="100" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M85 0 Q100 30 115 0" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  ),
  "metron-pricing": (
    <svg viewBox="0 0 200 120" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      {[20, 45, 70, 95, 120, 145, 170].map((x, i) => (
        <g key={x}>
          <line x1={x} y1={20 + (i % 3) * 10} x2={x} y2={100 - (i % 2) * 15} stroke="currentColor" strokeWidth="1.5" />
          <rect x={x - 5} y={40 + (i % 4) * 8} width="10" height="26" fill="currentColor" opacity="0.6" />
        </g>
      ))}
    </svg>
  ),
  "rubiks-clock": (
    <svg viewBox="0 0 200 120" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      {Array.from({ length: 4 }).map((_, row) =>
        Array.from({ length: 6 }).map((_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={20 + col * 32}
            cy={20 + row * 28}
            r="10"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        )),
      )}
    </svg>
  ),
  "soiree-popcorn": (
    <svg viewBox="0 0 200 120" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <rect x="10" y="10" width="180" height="100" rx="8" fill="none" stroke="currentColor" strokeWidth="1.5" />
      {Array.from({ length: 8 }).map((_, i) => (
        <circle key={`t-${i}`} cx={25 + i * 22} cy="20" r="5" fill="currentColor" opacity="0.5" />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <circle key={`b-${i}`} cx={25 + i * 22} cy="100" r="5" fill="currentColor" opacity="0.5" />
      ))}
    </svg>
  ),
};

export function ProjectIllustration({ id }: { id: string }) {
  return (
    <div aria-hidden="true" className="text-accent-cyan/40">
      {PATTERNS[id] ?? null}
    </div>
  );
}
```

- [ ] **Step 2: Create `components/project-card.tsx`**

```tsx
import type { ProjectContent } from "@/content/types";
import { ProjectIllustration } from "./project-illustration";

export function ProjectCard({ project }: { project: ProjectContent }) {
  return (
    <article className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-lg">
      <div className="absolute inset-0 opacity-60">
        <ProjectIllustration id={project.id} />
      </div>
      <div className="relative z-10">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-white">{project.name}</h3>
          <span className="font-mono text-xs text-white/50">{project.domain}</span>
        </div>
        <p className="mt-3 text-sm leading-relaxed text-white/75">{project.problem}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span key={tech} className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-white/70">
              {tech}
            </span>
          ))}
        </div>
        <p className="mt-4 text-sm italic text-accent-pink/90">{project.angle}</p>
        <div className="mt-5 flex gap-3 text-sm">
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-white/10 px-3 py-1.5 text-white transition-colors hover:bg-white/20"
          >
            Live
          </a>
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/15 px-3 py-1.5 text-white/80 transition-colors hover:bg-white/10"
            >
              GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
```

- [ ] **Step 3: Create `components/projects.tsx`**

```tsx
"use client";

import { useLocale } from "@/lib/locale-context";
import { ProjectCard } from "./project-card";
import { ScrollReveal } from "./scroll-reveal";

export function Projects() {
  const { content } = useLocale();

  return (
    <section id="projects" className="relative mx-auto max-w-5xl px-6 py-24">
      <ScrollReveal>
        <h2 className="font-display text-2xl font-semibold text-white">{content.projects.heading}</h2>
        <p className="mt-2 max-w-2xl text-sm text-white/65">{content.projects.intro}</p>
      </ScrollReveal>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {content.projects.items.map((project, index) => (
          <ScrollReveal key={project.id} delay={index * 0.08}>
            <ProjectCard project={project} />
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 4: Verify**

Add `<Projects />` after `<About />` in `app/page.tsx`. Run `pnpm build`, reload, scroll to Projects, confirm 4 cards render with distinct background illustrations, stack badges, angle text, a "Live" link on every card, and no "GitHub" button on any (since `githubUrl` is `null` for all four). Toggle language and confirm problem/angle text switches.

- [ ] **Step 5: Commit**

```bash
git add components/project-illustration.tsx components/project-card.tsx components/projects.tsx app/page.tsx
git commit -m "feat: add projects section"
```

---

### Task 9: Self-hosted infrastructure section

**Files:**
- Create: `components/infra-diagram.tsx`, `components/self-hosted-infra.tsx`

**Interfaces:**
- Consumes: `useLocale()` (Task 2), `<ScrollReveal>` (Task 4).
- Produces: `<SelfHostedInfra />`.

- [ ] **Step 1: Create `components/infra-diagram.tsx`**

```tsx
const CHAIN = ["Cloudflare DNS", "Traefik", "Docker / Coolify"];
const APPS = ["GVVB", "Metron", "Clock", "Popcorn"];

export function InfraDiagram() {
  return (
    <svg
      viewBox="0 0 320 160"
      className="h-full w-full text-accent-cyan/70"
      role="img"
      aria-label="Cloudflare DNS to Traefik to Docker and Coolify to four applications in production"
    >
      {CHAIN.map((label, i) => (
        <g key={label}>
          <rect x={10} y={10 + i * 40} width="140" height="28" rx="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
          <text x={80} y={28 + i * 40} textAnchor="middle" fontSize="9" fill="currentColor">
            {label}
          </text>
          {i < CHAIN.length - 1 && (
            <line x1="80" y1={38 + i * 40} x2="80" y2={50 + i * 40} stroke="currentColor" strokeWidth="1.5" />
          )}
        </g>
      ))}
      {APPS.map((app, i) => (
        <g key={app}>
          <line x1="80" y1="98" x2={200 + i * 30} y2="118" stroke="currentColor" strokeWidth="1" opacity="0.6" />
          <rect x={170 + i * 30} y="118" width="55" height="24" rx="5" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <text x={197 + i * 30} y="133" textAnchor="middle" fontSize="6" fill="currentColor">
            {app}
          </text>
        </g>
      ))}
    </svg>
  );
}
```

- [ ] **Step 2: Create `components/self-hosted-infra.tsx`**

```tsx
"use client";

import { useLocale } from "@/lib/locale-context";
import { InfraDiagram } from "./infra-diagram";
import { ScrollReveal } from "./scroll-reveal";

export function SelfHostedInfra() {
  const { content } = useLocale();

  return (
    <section className="relative mx-auto max-w-5xl px-6 py-16">
      <ScrollReveal>
        <div className="grid gap-8 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-lg sm:grid-cols-[1.2fr_1fr] sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">{content.infra.heading}</h2>
            <p className="mt-4 text-sm leading-relaxed text-white/75">{content.infra.body}</p>
          </div>
          <div className="h-40">
            <InfraDiagram />
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
```

- [ ] **Step 3: Verify**

Add `<SelfHostedInfra />` after `<Projects />` in `app/page.tsx`. Run `pnpm build`, reload, scroll to the section, confirm the diagram (DNS → Traefik → Docker/Coolify → 4 app boxes) and body text render without overlapping labels, and text updates on language toggle.

- [ ] **Step 4: Commit**

```bash
git add components/infra-diagram.tsx components/self-hosted-infra.tsx app/page.tsx
git commit -m "feat: add self-hosted infrastructure section"
```

---

### Task 10: Skills section

**Files:**
- Create: `components/skills.tsx`

**Interfaces:**
- Consumes: `useLocale()` (Task 2), `<ScrollReveal>` (Task 4).
- Produces: `<Skills />` with `id="skills"`.

- [ ] **Step 1: Create `components/skills.tsx`**

```tsx
"use client";

import { useLocale } from "@/lib/locale-context";
import { ScrollReveal } from "./scroll-reveal";

export function Skills() {
  const { content } = useLocale();

  return (
    <section id="skills" className="relative mx-auto max-w-5xl px-6 py-24">
      <ScrollReveal>
        <h2 className="font-display text-2xl font-semibold text-white">{content.skills.heading}</h2>
      </ScrollReveal>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        {content.skills.groups.map((group, index) => (
          <ScrollReveal key={group.category} delay={index * 0.06}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <h3 className="font-display text-sm font-semibold uppercase tracking-wide text-accent-cyan">
                {group.category}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="rounded-full border border-white/15 px-2.5 py-1 text-xs text-white/75">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify**

Add `<Skills />` after `<SelfHostedInfra />` in `app/page.tsx`. Run `pnpm build`, reload, scroll to Skills, confirm 5 category cards with the right badges, fading in with a slight stagger.

- [ ] **Step 3: Commit**

```bash
git add components/skills.tsx app/page.tsx
git commit -m "feat: add skills section"
```

---

### Task 11: Experience section

**Files:**
- Create: `components/experience.tsx`

**Interfaces:**
- Consumes: `useLocale()` (Task 2), `<ScrollReveal>` (Task 4).
- Produces: `<Experience />` with `id="experience"`.

- [ ] **Step 1: Create `components/experience.tsx`**

```tsx
"use client";

import { useLocale } from "@/lib/locale-context";
import { ScrollReveal } from "./scroll-reveal";

export function Experience() {
  const { content } = useLocale();

  return (
    <section id="experience" className="relative mx-auto max-w-3xl px-6 py-24">
      <ScrollReveal>
        <h2 className="font-display text-2xl font-semibold text-white">{content.experience.heading}</h2>
      </ScrollReveal>
      <div className="mt-8 space-y-6">
        {content.experience.items.map((item, index) => (
          <ScrollReveal key={item.company} delay={index * 0.08}>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-white">
                  {item.role} · {item.company}
                </h3>
                <span className="font-mono text-xs text-white/50">{item.period}</span>
              </div>
              <p className="mt-1 text-xs uppercase tracking-wide text-white/50">{item.location}</p>
              <p className="mt-3 text-sm leading-relaxed text-white/75">{item.summary}</p>
            </div>
          </ScrollReveal>
        ))}
      </div>
      <ScrollReveal delay={0.15}>
        <a
          href={content.experience.cvUrl}
          className="mt-6 inline-block rounded-full border border-white/20 px-4 py-2 text-sm text-white/90 transition-colors hover:bg-white/10"
        >
          {content.experience.cvLabel}
        </a>
      </ScrollReveal>
    </section>
  );
}
```

- [ ] **Step 2: Verify**

Add `<Experience />` after `<Skills />` in `app/page.tsx`. Run `pnpm build`, reload, scroll to Experience, confirm both Wakam and Renault Group blocks render with correct period/location/summary and the CV download link is present.

- [ ] **Step 3: Commit**

```bash
git add components/experience.tsx app/page.tsx
git commit -m "feat: add experience section"
```

---

### Task 12: Contact section

**Files:**
- Create: `components/contact.tsx`

**Interfaces:**
- Consumes: `useLocale()` (Task 2), `<ScrollReveal>` (Task 4), `<GradientBackground variant="reverse" />` (Task 3).
- Produces: `<Contact />` with `id="contact"`.

- [ ] **Step 1: Create `components/contact.tsx`**

```tsx
"use client";

import { useState } from "react";
import { useLocale } from "@/lib/locale-context";
import { GradientBackground } from "./gradient-background";
import { ScrollReveal } from "./scroll-reveal";

export function Contact() {
  const { content } = useLocale();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content.contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden px-6 py-24 text-center">
      <GradientBackground variant="reverse" />
      <div className="relative z-10 mx-auto max-w-2xl">
        <ScrollReveal>
          <h2 className="font-display text-2xl font-semibold text-white">{content.contact.heading}</h2>
          <p className="mt-4 text-sm text-white/75">{content.contact.body}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleCopy}
              className="rounded-full bg-accent-pink px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-90"
            >
              {copied ? content.contact.copiedLabel : content.contact.copyLabel}
            </button>
            <a
              href={content.contact.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 px-4 py-2 text-sm text-white/90 transition-colors hover:bg-white/10"
            >
              {content.contact.linkedinLabel}
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify**

Add `<Contact />` after `<Experience />` in `app/page.tsx`. Run `pnpm build`, reload, scroll to Contact, confirm the reversed gradient blobs render, click the "Copy email" button and `read_page` to confirm the label changes to "Copied!", and confirm the LinkedIn link is correct.

- [ ] **Step 3: Commit**

```bash
git add components/contact.tsx app/page.tsx
git commit -m "feat: add contact section"
```

---

### Task 13: Footer, final page assembly, and SEO metadata

**Files:**
- Create: `components/footer.tsx`, `app/sitemap.ts`, `app/robots.ts`
- Modify: `app/page.tsx` (final version), `app/layout.tsx` (final metadata)

**Interfaces:**
- Consumes: every component from Tasks 5–12.
- Produces: the final `Home` page composed of `Nav`, `Hero`, `About`, `Projects`, `SelfHostedInfra`, `Skills`, `Experience`, `Contact`, `Footer`, in that order.

- [ ] **Step 1: Create `components/footer.tsx`**

```tsx
"use client";

import { useLocale } from "@/lib/locale-context";

export function Footer() {
  const { content } = useLocale();

  return (
    <footer className="relative border-t border-white/10 px-6 py-10 text-center text-xs text-white/50">
      <p>{content.footer.infraNote}</p>
      <div className="mt-3 flex items-center justify-center gap-4">
        <a href={content.hero.githubUrl} target="_blank" rel="noreferrer" className="hover:text-white">
          {content.hero.githubLabel}
        </a>
        <a href={content.hero.linkedinUrl} target="_blank" rel="noreferrer" className="hover:text-white">
          {content.hero.linkedinLabel}
        </a>
        <a href={`mailto:${content.hero.email}`} className="hover:text-white">
          {content.hero.email}
        </a>
      </div>
    </footer>
  );
}
```

- [ ] **Step 2: Replace `app/page.tsx` with the final assembly**

```tsx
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
```

- [ ] **Step 3: Set final metadata in `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import { LocaleProvider } from "@/lib/locale-context";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

const SITE_URL = "https://geoffroybl.dev"; // placeholder domain — update once the real domain is chosen and DNS is set up

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Geoffroy Boccon-Liaudet — Software Engineer, Full Stack",
  description:
    "Full stack software engineer portfolio — 4 self-hosted production projects, infra on Hetzner with Docker, Coolify and Traefik.",
  openGraph: {
    title: "Geoffroy Boccon-Liaudet — Software Engineer, Full Stack",
    description:
      "Full stack software engineer portfolio — 4 self-hosted production projects, infra on Hetzner with Docker, Coolify and Traefik.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans">
        <LocaleProvider>{children}</LocaleProvider>
      </body>
    </html>
  );
}
```

- [ ] **Step 4: Create `app/sitemap.ts`**

```ts
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: "https://geoffroybl.dev",
      lastModified: new Date(),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
```

- [ ] **Step 5: Create `app/robots.ts`**

```ts
import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: "https://geoffroybl.dev/sitemap.xml",
  };
}
```

- [ ] **Step 6: Verify**

Run: `pnpm build`
Expected: build succeeds, output lists `/`, `/sitemap.xml`, `/robots.txt` as generated routes.

Reload the preview and:
- Screenshot the page at the very top, middle (Projects/Infra), and bottom (Contact/Footer).
- Click each nav link (`About`, `Projects`, `Skills`, `Experience`, `Contact`) and confirm the page scrolls to the matching section.
- `read_page` on `http://localhost:3000` and confirm the `<title>` and meta description match Step 3.

- [ ] **Step 7: Commit**

```bash
git add components/footer.tsx app/page.tsx app/layout.tsx app/sitemap.ts app/robots.ts
git commit -m "feat: assemble full page, add footer and SEO metadata"
```

---

### Task 14: Dockerfile and final polish pass

**Files:**
- Create: `Dockerfile`, `.dockerignore`

**Interfaces:**
- Consumes: `output: "standalone"` in `next.config.ts` (Task 1).
- Produces: a buildable Docker image exposing port 3000, ready to be wired into Coolify in a future, separate deployment session.

- [ ] **Step 1: Create `.dockerignore`**

```
node_modules
.next
.git
.superpowers
docs
*.md
```

- [ ] **Step 2: Create `Dockerfile`**

```dockerfile
FROM node:20-alpine AS base

FROM base AS deps
WORKDIR /app
RUN corepack enable
COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile

FROM base AS builder
WORKDIR /app
RUN corepack enable
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN pnpm build

FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static
USER nextjs
EXPOSE 3000
ENV PORT=3000
CMD ["node", "server.js"]
```

Note: `COPY --from=builder /app/public ./public` requires a `public/` directory to exist. If it doesn't yet (no CV PDF added), create an empty `public/.gitkeep` first so the build doesn't fail on a missing path.

- [ ] **Step 3: Ensure `public/` exists**

Run: `mkdir -p public && touch public/.gitkeep` (skip if `public/` already exists from Task 1's Next.js files).

- [ ] **Step 4: Verify the Docker build (best-effort)**

Run: `docker build -t portfolio .`
Expected: image builds successfully. If Docker Desktop isn't running, skip this step and instead re-confirm by inspection that `next.config.ts` has `output: "standalone"` (required for the `COPY --from=builder /app/.next/standalone` step to have anything to copy) — do not treat a skipped Docker build as a failed task.

- [ ] **Step 5: Responsive and accessibility polish pass**

Using the browser tool:
- `resize_window` to `mobile` (375×812): reload, screenshot the full page scroll (Hero, Projects grid should stack to 1 column, Skills grid should stack to 1 column), confirm no horizontal scrollbar anywhere.
- `resize_window` to `tablet` (768×1024): reload, screenshot, confirm the 2-column grids (Projects, Skills) still look balanced.
- `resize_window` back to `desktop` when done.
- Tab through the page with the keyboard (`key: "Tab"` repeated) and confirm a visible cyan focus outline appears on nav links, project links, and the copy-email button (the `:focus-visible` rule added in Task 3).
- Confirm in the code (no live test needed) that `prefers-reduced-motion: reduce` disables the blob drift (`motion-safe:` variant in `gradient-background.tsx`) and reduces `ScrollReveal`'s translation to 0 (`useReducedMotion` check) — this satisfies the spec's accessibility requirement even though it can't be triggered from this browser tool.

- [ ] **Step 6: Commit**

```bash
git add Dockerfile .dockerignore public
git commit -m "chore: add Dockerfile for future Coolify deployment"
```

---

## Self-Review Notes

- **Spec coverage:** every spec section has a task — scaffold/stack (Task 1), content/i18n (Task 2), visual system (Task 3), animations (Task 4), Nav (Task 5), Hero/About (Tasks 6–7), Projects + illustrations (Task 8), self-hosted infra encart (Task 9), Skills (Task 10), Experience (Task 11), Contact (Task 12), assembly/SEO (Task 13), Dockerfile + responsive/a11y (Task 14). No automated tests, per spec.
- **Placeholder scan:** no TBD/"add later" steps. Two intentionally-deferred, concrete items are called out explicitly rather than left vague: `githubUrl: null` (documented reason + `ProjectCard` already handles it conditionally) and the placeholder `SITE_URL`/domain in `app/layout.tsx` and `app/sitemap.ts`/`app/robots.ts` (functional now, flagged with an inline comment to update once the real domain is live).
- **Type consistency:** `SiteContent` (Task 2) is used identically by every section component; `ProjectContent` (Task 2) matches the props `ProjectCard` (Task 8) destructures; `useLocale()`'s return shape (`{ locale, setLocale, content }`) is consistent between `lib/locale-context.tsx`, `LanguageToggle`, and every section.
