export interface Education {
  id: number;
  school: string;
  degree: string;
  period: string;
  description?: string;
  grade?: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string[];
  link?: string;
  image: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  description: string;
}

export interface Certificate {
  id: number;
  title: string;
  issuer?: string;
}