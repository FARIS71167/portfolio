/**
 * ============================================================
 *  SHARED TYPES
 * ------------------------------------------------------------
 *  These describe the *shape* of the content in `src/data/`.
 *  You normally won't need to edit this file — it just makes
 *  sure that whenever you edit a data file, TypeScript will
 *  warn you if a field is missing or misspelled.
 * ============================================================
 */

export interface Profile {
  name: string;
  role: string;
  location: string;
  tagline: string;
  bio: string;
  /** Path relative to /public, e.g. "/images/profile/headshot.jpg" */
  avatar: string;
  quickFacts: { label: string; value: string }[];
}

export interface Skill {
  name: string;
  category: "software" | "focus";
  description: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  location?: string;
  startDate: string;
  endDate: string; // use "Present" for ongoing
  summary: string;
  tools?: string[];
}

export interface ProjectResult {
  label: string;
  value: string;
}

export interface Project {
  slug: string;
  sheetNumber: string; // e.g. "A-101" — the drawing-sheet index shown in the UI
  title: string;
  type: string;
  scale?: string;
  description: string;
  brief: string;
  approach: string;
  outcome: string;
  technologies: string[];
  /** Paths relative to /public */
  heroImage: string;
  images: { src: string; caption: string; tag: string }[];
  githubUrl?: string;
  liveUrl?: string;
  results?: ProjectResult[];
  featured?: boolean;
}

export interface ConceptItem {
  title: string;
  image: string;
  description: string;
}

export interface EducationItem {
  institution: string;
  degree: string;
  startYear: string;
  endYear: string;
  accreditation?: string;
  coursework?: string[];
  studioProjects?: string[];
}

export interface Certificate {
  name: string;
  issuer: string;
  year?: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  phoneDisplay: string;
  location: string;
}
