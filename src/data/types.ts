import type { Locale } from "@/lib/i18n";

export type LocalizedText = Record<Locale, string>;

export type LocalizedList = Record<Locale, string[]>;

export type ProjectCategory = "fullstack" | "frontend" | "webapp";

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  brandMark: string;
  location: LocalizedText;
  availability: {
    available: boolean;
    label: LocalizedText;
  };
  email: string;
  resumeUrl: string;
  socials: {
    github: string;
    linkedin: string;
    x?: string;
  };
}

export interface Project {
  slug: string;
  title: LocalizedText;
  summary: LocalizedText;
  category: ProjectCategory;
  year: string;
  role: LocalizedText;
  techStack: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  caseStudy: {
    problem: LocalizedText;
    solution: LocalizedText;
    features: LocalizedList;
    outcome: LocalizedText;
  };
}

export interface ExperienceItem {
  id: string;
  type: "work" | "education";
  role: LocalizedText;
  organization: string;
  period: LocalizedText;
  location: LocalizedText;
  highlights: LocalizedList;
}

export interface TechGroup {
  id: string;
  label: LocalizedText;
  items: string[];
}

export interface Certification {
  id: string;
  title: LocalizedText;
  issuer: string;
  year: string;
  credentialId?: string;
  verifyUrl?: string;
}
