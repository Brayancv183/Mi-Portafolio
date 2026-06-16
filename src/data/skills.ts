import { Skill } from "@/types";

export const skills: Skill[] = [
  // Frontend
  { name: "HTML5", icon: "SiHtml5", level: "avanzado", category: "Frontend" },
  { name: "CSS3", icon: "SiCss", level: "avanzado", category: "Frontend" },
  {
    name: "JavaScript",
    icon: "SiJavascript",
    level: "avanzado",
    category: "Frontend",
  },
  { name: "React", icon: "SiReact", level: "intermedio", category: "Frontend" },
  {
    name: "Next.js",
    icon: "SiNextdotjs",
    level: "intermedio",
    category: "Frontend",
  },
  {
    name: "Tailwind CSS",
    icon: "SiTailwindcss",
    level: "avanzado",
    category: "Frontend",
  },

  // Backend
  { name: "Python", icon: "SiPython", level: "avanzado", category: "Backend" },
  { name: "Java", icon: "SiJouav", level: "intermedio", category: "Backend" },
  { name: "PHP", icon: "SiPhp", level: "intermedio", category: "Backend" },
  { name: "Node.js", icon: "SiNodedotjs", level: "basico", category: "Backend" },
  { name: "Laravel", icon: "SiLaravel", level: "intermedio", category: "Backend" },

  // Mobile
  {
    name: "Dart",
    icon: "SiDart",
    level: "intermedio",
    category: "Mobile",
  },
  {
    name: "Flutter",
    icon: "SiFlutter",
    level: "intermedio",
    category: "Mobile",
  },

  // Database
  { name: "MySQL", icon: "SiMysql", level: "intermedio", category: "Base de Datos" },
  { name: "SQL", icon: "SiSqlite", level: "intermedio", category: "Base de Datos" },

  // Tools
  { name: "Git", icon: "SiGit", level: "avanzado", category: "Herramientas" },
  { name: "GitHub", icon: "SiGithub", level: "avanzado", category: "Herramientas" },

  // AI
  {
    name: "Prompt Engineering",
    icon: "SiOpenai",
    level: "avanzado",
    category: "IA",
  },
  {
    name: "IA Generativa",
    icon: "SiGooglegemini",
    level: "intermedio",
    category: "IA",
  },
];
