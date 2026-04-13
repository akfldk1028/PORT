export type ProjectCategory =
  | "architecture"
  | "development"
  | "research"
  | "follow-up-study";

export interface ProjectMeta {
  key: string;
  value: string;
}

export interface ProjectImage {
  src: string;
  caption: string;
  small: boolean;
}

export interface Project {
  slug: string;
  title: string;
  category: ProjectCategory;
  meta: ProjectMeta[];
  description: string[];
  images: ProjectImage[];
  thumbnail: string;
  order: number;
}
