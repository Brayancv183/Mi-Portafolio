export interface Experience {
  id: string;
  company: string;
  position: string;
  period: string;
  description: string[];
  technologies: string[];
}

export const experiences: Experience[] = [
  {
    id: "freelance",
    company: "Freelance",
    position: "Desarrollador Full Stack",
    period: "2024 - Presente",
    description: [
      "Desarrollo de aplicaciones web completas usando React, Next.js y Node.js",
      "Implementación de bases de datos MongoDB y PostgreSQL",
      "Diseño de interfaces de usuario responsivas y modernas",
    ],
    technologies: ["React", "Next.js", "Node.js", "MongoDB", "TypeScript"],
  },
];
