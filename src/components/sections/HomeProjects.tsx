"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { projects } from "@/data/projects";
import { ExternalLink, X, ArrowRight } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/types";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";
import {
  SiReact, SiVite, SiLaravel, SiPhp, SiMysql, SiLeaflet,
} from "react-icons/si";
import type { IconType } from "react-icons";

const techIcons: Record<string, { icon: IconType; color: string }> = {
  React: { icon: SiReact, color: "#61DAFB" },
  Vite: { icon: SiVite, color: "#646CFF" },
  Laravel: { icon: SiLaravel, color: "#FF2D20" },
  PHP: { icon: SiPhp, color: "#777BB4" },
  MySQL: { icon: SiMysql, color: "#4479A1" },
  Leaflet: { icon: SiLeaflet, color: "#199900" },
};

function SidePanel({ project, onClose, t }: { project: Project; onClose: () => void; t: (typeof translations)["es"] | (typeof translations)["en"] }) {
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-50 flex justify-end"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />

      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 30, stiffness: 300 }}
        className="relative w-full max-w-lg h-full bg-surface-0 border-l border-border-theme overflow-y-auto"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-gray-900 bg-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
        >
          <X size={14} />
          {t.common.close}
        </button>

        <div className="relative w-full h-56 sm:h-64 overflow-hidden bg-surface-1">
          {project.image && (
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover object-top"
              sizes="500px"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-surface-0 via-transparent to-transparent" />
        </div>

        <div className="p-6 sm:p-8 space-y-5">
          <div>
            <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-surface-1 text-text-secondary text-[11px] font-medium border border-border-theme mb-3">
              {project.category}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-text-primary mt-3">
              {project.title}
            </h3>
          </div>

          <p className="text-text-secondary text-sm leading-relaxed">
            {project.longDescription}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {project.technologies.slice(0, 5).map((tech) => {
              const techData = techIcons[tech];
              const Icon = techData?.icon;
              return (
                <span
                  key={tech}
                  className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono rounded-md bg-surface-1 text-text-secondary border border-border-theme"
                >
                  {Icon && <Icon size={10} style={{ color: techData.color }} />}
                  {tech}
                </span>
              );
            })}
          </div>

          <div className="pt-4">
            <a
              href="/proyectos"
              className="group inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-gray-900 bg-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]"
            >
              {t.home.projects.goToProject}
              <ExternalLink size={14} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function HomeProjects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const { language } = useSettings();
  const t = translations[language];

  return (
    <section className="py-24">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-text-secondary text-xs font-mono mb-2">{t.home.projects.comment}</p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-text-primary">
            {t.home.projects.title}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {projects.map((project, index) => (
            <motion.button
              key={project.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              onClick={() => setSelectedProject(project)}
              className="group relative text-left rounded-2xl border border-border-theme bg-surface-0 overflow-hidden hover:border-text-primary/20 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative w-full h-48 overflow-hidden bg-surface-1">
                {project.image && (
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-surface-0 via-surface-0/20 to-transparent" />

                {/* Category badge */}
                <span className="absolute top-3 left-3 px-2 py-0.5 rounded-md bg-black/60 backdrop-blur-sm text-text-secondary text-[10px] font-mono border border-text-primary/10">
                  {project.category}
                </span>
              </div>

              {/* Content */}
              <div className="p-5 space-y-3">
                <h3 className="text-lg font-bold text-text-primary group-hover:text-text-primary/90 transition-colors">
                  {project.title}
                </h3>
                <p className="text-text-secondary text-xs leading-relaxed line-clamp-2">
                  {project.description}
                </p>

                {/* Tech tags */}
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech) => {
                    const techData = techIcons[tech];
                    const Icon = techData?.icon;
                    return (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-mono rounded-md bg-surface-1 text-text-secondary border border-border-theme"
                      >
                        {Icon && <Icon size={9} style={{ color: techData.color }} />}
                        {tech}
                      </span>
                    );
                  })}
                </div>

                {/* Arrow */}
                <div className="flex items-center gap-1.5 text-xs text-text-secondary group-hover:text-text-primary transition-colors pt-1">
                  <span>{t.home.projects.viewDetails}</span>
                  <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <SidePanel
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
            t={t}
          />
        )}
      </AnimatePresence>
    </section>
  );
}
