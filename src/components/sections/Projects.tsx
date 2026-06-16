"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { KineticText } from "@/components/KineticText";
import { projects } from "@/data/projects";
import { ExternalLink, Star, ChevronRight } from "lucide-react";
import Image from "next/image";
import { SiReact, SiLaravel, SiPhp, SiMysql, SiVite, SiLeaflet } from "react-icons/si";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";

type Translation = typeof translations["es"] | typeof translations["en"];

const techIconMap: Record<string, { icon: typeof SiReact; brand: string }> = {
  React: { icon: SiReact, brand: "#61DAFB" },
  Vite: { icon: SiVite, brand: "#646CFF" },
  Laravel: { icon: SiLaravel, brand: "#FF2D20" },
  PHP: { icon: SiPhp, brand: "#777BB4" },
  MySQL: { icon: SiMysql, brand: "#4479A1" },
  Leaflet: { icon: SiLeaflet, brand: "#199900" },
};

function TechIcon({ tech }: { tech: string }) {
  const entry = techIconMap[tech];
  const Icon = entry?.icon;
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-[#388bfd]/10 text-[#79c0ff] border border-[#388bfd]/20 hover:bg-[#388bfd]/20 transition-colors cursor-default">
      {Icon && <Icon size={12} style={{ color: entry.brand }} className="transition-colors" />}
      {tech}
    </span>
  );
}

function HighlightBadge({ text, index }: { text: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="flex items-center gap-2 px-3 py-2 rounded-lg bg-surface-1 border border-border-theme text-text-primary text-xs hover:border-[#3fb950]/40 transition-colors"
    >
      <ChevronRight size={12} className="text-[#3fb950] flex-shrink-0" />
      <span>{text}</span>
    </motion.div>
  );
}

function ProjectScrollCard({ project, t }: { project: typeof projects[0]; t: Translation }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.4], [0.85, 1]);
  const y = useTransform(scrollYProgress, [0, 0.4], [80, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.3], [0.6, 1]);
  const borderRadius = useTransform(scrollYProgress, [0, 0.4], ["2rem", "1rem"]);

  return (
    <motion.div
      ref={containerRef}
      style={{ scale, y, opacity, borderRadius }}
      className="mb-16 sm:mb-24"
    >
      <div className="relative rounded-2xl border border-border-theme bg-surface-0 overflow-hidden group hover:border-[#3fb950]/30 transition-colors duration-500">
        {/* Glow effect */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{ boxShadow: "0 0 80px rgba(63,185,80,0.08) inset" }} />

        {/* Image Section */}
        <div className="relative w-full h-56 sm:h-72 md:h-80 overflow-hidden bg-surface-1">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
            sizes="(max-width: 768px) 100vw, 1024px"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-surface-0 via-transparent to-transparent" />

          {/* Featured badge */}
          {project.featured && (
            <div className="absolute top-4 right-4 flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#3fb950]/10 border border-[#3fb950]/20 backdrop-blur-sm">
              <Star size={12} className="text-[#3fb950]" />
              <span className="text-[#3fb950] text-[11px] font-bold">{t.projects.featured}</span>
            </div>
          )}

          {/* Category */}
          <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-surface-0/80 backdrop-blur-sm text-[#d2a8ff] text-[11px] font-medium border border-border-theme">
            {project.category}
          </div>
        </div>

        {/* Content Section */}
        <div className="p-6 sm:p-8">
          {/* Title */}
          <h3 className="text-2xl sm:text-3xl font-bold text-text-primary mb-3 group-hover:text-[#3fb950] transition-colors">
            {project.title}
          </h3>

          {/* Long description */}
          <p className="text-text-secondary text-sm leading-relaxed mb-6 max-w-3xl">
            {project.longDescription}
          </p>

          {/* Technologies with icons */}
          <div className="flex flex-wrap gap-1.5 mb-6">
            {project.technologies.map((tech) => (
              <TechIcon key={tech} tech={tech} />
            ))}
          </div>

          {/* Highlights */}
          {project.highlights && project.highlights.length > 0 && (
            <div className="mb-6">
              <h4 className="text-xs font-bold text-text-primary mb-3 uppercase tracking-wider">{t.projects.highlights}</h4>
              <div className="grid sm:grid-cols-2 gap-2">
                {project.highlights.map((h, i) => (
                  <HighlightBadge key={i} text={h} index={i} />
                ))}
              </div>
            </div>
          )}

          {/* Links */}
          <div className="flex items-center gap-3 pt-4 border-t border-border-theme">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-surface-2 border border-border-theme text-text-primary text-xs font-medium hover:bg-surface-3 hover:border-text-secondary/30 transition-all"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
                <span>{t.projects.viewCode}</span>
              </a>
            )}
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl bg-[#3fb950]/10 border border-[#3fb950]/20 text-[#3fb950] text-xs font-medium hover:bg-[#3fb950]/20 transition-all"
              >
                <ExternalLink size={14} />
                <span>{t.projects.liveDemo}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Projects() {
  const allProjects = projects;
  const { language } = useSettings() as { language: "es" | "en" };
  const t = translations[language];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Orbit bg */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg width="600" height="600" viewBox="0 0 600 600" className="opacity-10" aria-hidden="true">
          <circle cx="300" cy="300" r="120" fill="none" stroke="#3fb950" strokeWidth="0.5" strokeDasharray="4 4">
            <animateTransform attributeName="transform" type="rotate" from="0 300 300" to="360 300 300" dur="40s" repeatCount="indefinite" />
          </circle>
          <circle cx="300" cy="300" r="200" fill="none" stroke="#79c0ff" strokeWidth="0.5" strokeDasharray="4 4">
            <animateTransform attributeName="transform" type="rotate" from="360 300 300" to="0 300 300" dur="60s" repeatCount="indefinite" />
          </circle>
          <circle cx="300" cy="300" r="280" fill="none" stroke="#d2a8ff" strokeWidth="0.5" strokeDasharray="4 4">
            <animateTransform attributeName="transform" type="rotate" from="0 300 300" to="360 300 300" dur="80s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h1 className="text-4xl sm:text-7xl md:text-8xl font-bold tracking-tight text-text-primary mb-4">
            <KineticText text={t.sections.projects} whileInView />
          </h1>
          <p className="text-text-secondary text-sm max-w-md mx-auto">
            {t.projects.subtitle}
          </p>
        </motion.div>

        {/* Project Cards with Scroll Animation */}
        <div className="space-y-8 sm:space-y-12">
          {allProjects.map((project) => (
            <ProjectScrollCard key={project.slug} project={project} t={t} />
          ))}
        </div>

        {/* More projects message */}
        {allProjects.length <= 2 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="text-center mt-16"
          >
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-border-theme bg-surface-0">
              <div className="w-2 h-2 rounded-full bg-[#3fb950] animate-pulse" />
              <span className="text-text-secondary text-xs">{t.common.moreSoon}</span>
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
