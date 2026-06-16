import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Proyectos | Brayan Chaux",
  description:
    "Proyectos de Brayan Chaux - Al Son del Huila, plataforma turistica con inteligencia artificial ganadora de beca de la Gobernacion del Huila.",
  alternates: { canonical: "https://portafolio-brayan.vercel.app/proyectos" },
  openGraph: {
    title: "Proyectos | Brayan Chaux",
    description:
      "Proyectos de Brayan Chaux - Al Son del Huila y otros proyectos destacados.",
    url: "https://brayanchaux.dev/proyectos",
  },
};

export default function ProyectosLayout({ children }: { children: React.ReactNode }) {
  return children;
}
