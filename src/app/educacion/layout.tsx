import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Educacion | Brayan Chaux",
  description:
    "Formacion academica de Brayan Chaux - Ingenieria de Software en FET Neiva, Tecnico en Sistemas, Ingles B2, Bootcamp en Inteligencia Artificial.",
  alternates: { canonical: "https://portafolio-brayan.vercel.app/educacion" },
  openGraph: {
    title: "Educacion | Brayan Chaux",
    description:
      "Formacion academica de Brayan Chaux - Ingenieria de Software, Tecnico en Sistemas, Ingles B2.",
    url: "https://brayanchaux.dev/educacion",
  },
};

export default function EducacionLayout({ children }: { children: React.ReactNode }) {
  return children;
}
