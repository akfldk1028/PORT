import { projects } from "@/data/projects";
import { Project, ProjectCategory } from "@/types/project";

export function getAllProjects(): Project[] {
  return [...projects].sort((a, b) => a.order - b.order);
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getProjectSlugs(): string[] {
  return projects.map((p) => p.slug);
}

export function getFeaturedProjects(): Project[] {
  return getAllProjects().slice(0, 6);
}

export function getProjectsByCategory(category: ProjectCategory): Project[] {
  return getAllProjects().filter((p) => p.category === category);
}

export function getAllCategories(): ProjectCategory[] {
  return [...new Set(projects.map((p) => p.category))];
}

export function getCategoryLabel(category: ProjectCategory): string {
  const labels: Record<ProjectCategory, string> = {
    architecture: "Architecture",
    development: "Development",
    research: "Research",
    "follow-up-study": "Follow-Up Study",
  };
  return labels[category];
}
