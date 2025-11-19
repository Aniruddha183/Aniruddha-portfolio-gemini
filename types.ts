export interface Experience {
  id: number;
  role: string;
  company: string;
  location: string;
  period: string;
  description: string[];
}

export interface Project {
  id: number;
  title: string;
  tech: string[];
  description: string[];
  link?: string;
}

export interface Education {
  id: number;
  institution: string;
  degree: string;
  location: string;
  period: string;
}

export interface SkillCategory {
  name: string;
  skills: string[];
}