import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sobre Mi | Brayan Chaux",
  description:
    "Conoce a Brayan Chaux - Estudiante de Ingenieria de Software en FET Neiva, creador de Al Son del Huila. Tecnico en Soporte en Sistemas Informaticos y Redes.",
  alternates: { canonical: "https://portafolio-brayan.vercel.app/sobre-mi" },
  openGraph: {
    title: "Sobre Mi | Brayan Chaux",
    description:
      "Conoce a Brayan Chaux - Estudiante de Ingenieria de Software en FET Neiva, creador de Al Son del Huila.",
    url: "https://brayanchaux.dev/sobre-mi",
  },
};

export default function SobreMiLayout({ children }: { children: React.ReactNode }) {
  return children;
}
