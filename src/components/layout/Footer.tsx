"use client";

import { GithubIcon, LinkedinIcon } from "@/components/Icons";
import Link from "next/link";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";

const socialLinks = [
  { icon: GithubIcon, href: "https://github.com/Brayancv183", label: "GitHub" },
  { icon: LinkedinIcon, href: "https://www.linkedin.com/in/brayan-chaux-villarreal-16166a416/", label: "LinkedIn" },
];

export function Footer() {
  const { language } = useSettings();
  const t = translations[language].footer;
  const sections = translations[language].sections;

  const linkColumns = [
    {
      title: t.nav,
      links: [
        { label: sections.blog ? (language === "es" ? "Inicio" : "Home") : "Inicio", href: "/" },
        { label: sections.about, href: "/sobre-mi" },
        { label: sections.projects, href: "/proyectos" },
        { label: sections.blog, href: "/blog" },
      ],
    },
    {
      title: t.sections,
      links: [
        { label: sections.skills, href: "/habilidades" },
        { label: sections.experience, href: "/experiencia" },
        { label: sections.education, href: "/educacion" },
        { label: sections.certificates, href: "/certificados" },
      ],
    },
    {
      title: t.contact,
      links: [
        { label: "Brayancv183@gmail.com", href: "mailto:Brayancv183@gmail.com" },
        { label: "+57 318 298 4515", href: "tel:+573182984515" },
        { label: "Neiva, Huila", href: "#" },
        { label: "LinkedIn", href: "https://www.linkedin.com/in/brayan-chaux-villarreal-16166a416/" },
      ],
    },
  ];

  return (
    <footer className="relative overflow-hidden bg-page-bg px-4 py-10 md:px-8 before:absolute before:top-0 before:left-0 before:w-full before:h-32 before:pointer-events-none before:bg-linear-to-b before:from-transparent before:to-page-bg before:z-0">
      <div className="mx-auto max-w-7xl relative z-10">
        {/* Grid */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-3 lg:grid-cols-6">
          {/* Link columns */}
          {linkColumns.map((col) => (
            <div key={col.title} className="col-span-1">
              <h3 className="text-sm font-semibold text-text-primary">{col.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((link) => {
                  const isExternal = link.href.startsWith("http") || link.href.startsWith("mailto") || link.href.startsWith("tel");
                  if (isExternal) {
                    return (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm text-text-secondary transition-colors hover:text-text-primary"
                        >
                          {link.label}
                        </a>
                      </li>
                    );
                  }
                  return (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-sm text-text-secondary transition-colors hover:text-text-primary"
                      >
                        {link.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          {/* Brand column (2 cols) */}
          <div className="col-span-2 mt-8 lg:col-span-2 lg:mt-0">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 items-center justify-center rounded-sm bg-white text-black text-xs font-bold font-mono tracking-tight">
                {"</>"}
              </span>
              <span className="text-lg font-bold text-text-primary tracking-tight">BRAYAN CHAUX</span>
            </div>
            <p className="mt-4 max-w-xs text-sm text-text-secondary leading-relaxed">
              {t.brandDescription}
            </p>
            <div className="mt-6 flex items-center gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-text-secondary transition-colors hover:text-text-primary"
                    aria-label={social.label}
                  >
                    <Icon size={20} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 border-t border-border-theme pt-8">
          <p className="text-center text-sm text-text-secondary">
            © {new Date().getFullYear()} Brayan Chaux. {t.rights}
          </p>
        </div>
      </div>

      {/* Huge background text — ghost fade de abajo hacia arriba */}
      <div aria-hidden="true" className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[1080px] flex items-center justify-center text-center select-none opacity-70">
        <div
          className="text-[4rem] sm:text-[8rem] md:text-[12rem] lg:text-[16rem] xl:text-[24rem] leading-none font-black tracking-[-0.08em] text-text-primary whitespace-nowrap"
          style={{
            maskImage: "linear-gradient(to top, white 5%, transparent 70%)",
            WebkitMaskImage: "linear-gradient(to top, white 5%, transparent 70%)",
          }}
        >
          BRAYAN CHAUX
        </div>
      </div>
    </footer>
  );
}
