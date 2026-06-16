export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  technologies: string[];
  category: string;
  github?: string;
  demo?: string;
  featured: boolean;
  highlights: string[];
}

export interface Skill {
  name: string;
  icon: string;
  level: "avanzado" | "intermedio" | "basico";
  category: string;
}

export interface Education {
  title: string;
  institution: string;
  status: "completado" | "en curso" | "certificado";
  date?: string;
  description?: string;
  image?: string;
  location?: string;
  url?: string;
  skills?: string[];
  experience?: string;
}

export interface Certificate {
  id: string;
  name: string;
  organization: string;
  date: string;
  summary: string;
  skills: string[];
  pdfFile: string;
  verifyUrl?: string;
  hours?: string;
  color: string;
}

export interface NavLink {
  label: string;
  href: string;
}
