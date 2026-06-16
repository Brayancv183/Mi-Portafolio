import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Certificados | Brayan Chaux",
  description:
    "Certificaciones de Brayan Chaux - Prompt Engineering, Python, Ingles B2, Bootcamp en Inteligencia Artificial.",
  alternates: { canonical: "https://portafolio-brayan.vercel.app/certificados" },
  openGraph: {
    title: "Certificados | Brayan Chaux",
    description:
      "Certificaciones de Brayan Chaux - Prompt Engineering, Python, Ingles B2.",
    url: "https://brayanchaux.dev/certificados",
  },
};

export default function CertificadosLayout({ children }: { children: React.ReactNode }) {
  return children;
}
