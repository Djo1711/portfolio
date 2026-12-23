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
  liveUrl: string | null;
  githubUrl: string | null;
  logo?: string;
  status?: string;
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
  intro: string;
  highlights: string[];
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
