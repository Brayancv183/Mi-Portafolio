import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Experiencia | Brayan Chaux",
  description:
    "Experiencia profesional de Brayan Chaux - Desarrollador fullstack freelance con experiencia en React, Next.js, Laravel y bases de datos.",
  alternates: { canonical: "https://portafolio-brayan.vercel.app/experiencia" },
  openGraph: {
    title: "Experiencia | Brayan Chaux",
    description:
      "Experiencia profesional de Brayan Chaux - Desarrollador fullstack freelance.",
    url: "https://brayanchaux.dev/experiencia",
  },
};

export default function ExperienciaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
