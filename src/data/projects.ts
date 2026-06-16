import { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "al-son-del-huila",
    title: "Al Son del Huila",
    description:
      "Plataforma turistica con inteligencia artificial para descubrir los destinos del departamento del Huila, Colombia.",
    longDescription:
      "Plataforma web full-stack desarrollada como proyecto de grado para el tecnico en Soporte en Sistemas Informaticos y Redes. Ganadora de una beca de la Gobernacion del Huila. El sistema incluye un chatbot con IA (Groq/LLaMA) con RAG, un recomendador de destinos basado en quiz, mapa interactivo, rutas de viaje, red social de viajeros y exportacion de itinerarios a PDF/PNG.",
    image: "/images/projects/al-son-del-huila.png",
    technologies: [
      "React",
      "Vite",
      "Laravel",
      "PHP",
      "MySQL",
      "Groq API",
      "Leaflet",
      "Sanctum",
    ],
    category: "Fullstack",
    github: "https://github.com/Brayancv183/AL-SON-DEL-HUILA",
    featured: true,
    highlights: [
      "Ganadora de beca de la Gobernacion del Huila",
      "Chatbot con IA (Groq/LLaMA) y RAG",
      "100+ destinos reales de Huila",
      "Sistema de recomendacion con quiz interactivo",
      "Mapa interactivo con Leaflet",
      "Exportacion de itinerarios a PDF/PNG",
      "Autenticacion con Google OAuth",
      "Red social de viajeros",
    ],
  },
];
