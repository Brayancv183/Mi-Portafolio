import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blog | Brayan Chaux",
  description:
    "Articulos sobre desarrollo de software, tecnologia y proyectos de Brayan Chaux - React, Next.js, Flutter, Inteligencia Artificial.",
  alternates: { canonical: "https://portafolio-brayan.vercel.app/blog" },
  openGraph: {
    title: "Blog | Brayan Chaux",
    description:
      "Articulos sobre desarrollo de software, tecnologia y proyectos.",
    url: "https://brayanchaux.dev/blog",
  },
};

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return children;
}
