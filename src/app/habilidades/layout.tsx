import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Habilidades | Brayan Chaux",
  description:
    "Habilidades tecnicas de Brayan Chaux - React, Next.js, TypeScript, Node.js, Laravel, PHP, Python, Flutter, MySQL, PostgreSQL, MongoDB.",
  alternates: { canonical: "https://portafolio-brayan.vercel.app/habilidades" },
  openGraph: {
    title: "Habilidades | Brayan Chaux",
    description:
      "Habilidades tecnicas de Brayan Chaux - Frontend, Backend, Mobile, Bases de Datos.",
    url: "https://brayanchaux.dev/habilidades",
  },
};

export default function HabilidadesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
