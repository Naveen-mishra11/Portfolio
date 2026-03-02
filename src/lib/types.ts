export interface Skill {
  name: string;
  level: number; // 0-100
  category: 'Frontend' | 'Backend' | 'Database' | 'Tools' | 'Languages';
}

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  liveDemo?: string;
  github?: string;
  image?: string;
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  details: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  year: string;
  link?: string;
}

export interface Contact {
  email: string;
  phone: string;
  location: string;
  linkedin: string;
  github: string;
}

export interface ResumeData {
  name: string;
  title: string;
  profile: string;
  contact: Contact;
  skills: Skill[];
  projects: Project[];
  education: Education[];
  certificates: Certificate[];
}