import projectsData from "@/content/projects.json";
import researchData from "@/content/research.json";
import experienceData from "@/content/experience.json";

export type Project = {
  slug: string;
  title: string;
  subtitle: string;
  problem: string;
  solution: string;
  techStack: string[];
  impact: string;
  methodology: string;
  challenges: string;
  links: { github: string | null; demo: string | null; blog: string | null };
  date: string;
  featured: boolean;
};

export type ResearchEntry = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  link: string | null;
  code: string | null;
  summary: string;
};

export type ExperienceEntry = {
  title: string;
  company: string;
  location: string;
  start: string;
  end: string;
  highlights: string[];
};

export function getProjects(): Project[] {
  return projectsData as Project[];
}

export function getFeaturedProjects(): Project[] {
  return (projectsData as Project[]).filter((p) => p.featured);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return (projectsData as Project[]).find((p) => p.slug === slug);
}

export function getResearch(): ResearchEntry[] {
  return researchData as ResearchEntry[];
}

export function getExperience(): ExperienceEntry[] {
  return experienceData as ExperienceEntry[];
}
