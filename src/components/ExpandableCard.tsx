"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { useOutsideClick } from "@/hooks/use-outside-click";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiMongodb, SiTailwindcss, SiTypescript,
  SiVite, SiLaravel, SiPhp, SiMysql, SiLeaflet, SiDocker, SiGit, SiFigma,
  SiPython, SiPostgresql,
} from "react-icons/si";
import type { IconType } from "react-icons";

const techIconMap: Record<string, { icon: IconType; color: string }> = {
  React: { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs, color: "#FFFFFF" },
  "Node.js": { icon: SiNodedotjs, color: "#339933" },
  MongoDB: { icon: SiMongodb, color: "#47A248" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
  Vite: { icon: SiVite, color: "#646CFF" },
  Laravel: { icon: SiLaravel, color: "#FF2D20" },
  PHP: { icon: SiPhp, color: "#777BB4" },
  MySQL: { icon: SiMysql, color: "#4479A1" },
  Leaflet: { icon: SiLeaflet, color: "#199900" },
  Docker: { icon: SiDocker, color: "#2496ED" },
  Git: { icon: SiGit, color: "#F05032" },
  Figma: { icon: SiFigma, color: "#F24E1E" },
  Python: { icon: SiPython, color: "#3776AB" },
  PostgreSQL: { icon: SiPostgresql, color: "#4169E1" },
};

interface ExpandableCardProps {
  title: string;
  subtitle: string;
  description: string;
  longDescription?: string;
  icon: React.ReactNode;
  technologies?: string[];
  period?: string;
  status?: {
    color: string;
    label: string;
  };
  children?: React.ReactNode;
}

export function ExpandableCard({
  title,
  subtitle,
  description,
  longDescription,
  icon,
  technologies,
  period,
  status,
  children,
}: ExpandableCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [isExpanded, setIsExpanded] = useState(false);
  const { language } = useSettings();
  const t = translations[language].expandableCard;

  const handleClose = useCallback(() => {
    setIsExpanded(false);
  }, []);

  useOutsideClick(ref, handleClose);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClose();
      }
    };
    if (isExpanded) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [isExpanded, handleClose]);

  return (
    <>
      {/* Collapsed card */}
      <motion.div
        ref={!isExpanded ? ref : undefined}
        layout
        onClick={() => !isExpanded && setIsExpanded(true)}
        className="relative rounded-2xl border border-border-theme bg-black/40 backdrop-blur-sm overflow-hidden group hover:border-text-primary/20 transition-all duration-500 cursor-pointer"
      >
        {/* Glow */}
        <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" style={{ boxShadow: "0 0 60px rgba(255,255,255,0.05) inset" }} />

        <div className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-surface-1 flex items-center justify-center flex-shrink-0">
                {icon}
              </div>
              <div>
                <h3 className="text-base font-bold text-text-primary group-hover:text-text-primary transition-colors">
                  {title}
                </h3>
                <p className="text-text-secondary text-xs">{subtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {period && (
                <span className="px-3 py-1 rounded-lg bg-surface-1 border border-border-theme text-text-secondary text-xs font-mono">
                  {period}
                </span>
              )}
              {status && (
                <span className="px-2.5 py-1 rounded-md text-[11px] font-bold border bg-surface-1 border-border-theme text-text-secondary">
                  {status.label}
                </span>
              )}
            </div>
          </div>

          <p className="text-text-secondary text-sm leading-relaxed mb-4">
            {description}
          </p>

          {technologies && technologies.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
              {technologies.slice(0, 4).map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-surface-1 text-text-secondary border border-border-theme"
                >
                  {tech}
                </span>
              ))}
              {technologies.length > 4 && (
                <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-mono text-text-secondary bg-surface-1 border border-border-theme">
                  +{technologies.length - 4}
                </span>
              )}
            </div>
          )}

          {/* Click hint */}
          <div className="mt-4 flex items-center gap-1.5 text-text-primary text-xs opacity-0 group-hover:opacity-100 transition-opacity">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
            </svg>
            <span>{t.clickToExpand}</span>
          </div>
        </div>
      </motion.div>

      {/* Expanded overlay */}
      <AnimatePresence>
        {isExpanded && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-page-bg/80 backdrop-blur-sm z-[100]"
              onClick={handleClose}
            />
            <motion.div
              ref={ref}
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="fixed inset-4 sm:inset-8 md:inset-16 z-[100] flex flex-col overflow-hidden rounded-2xl border border-border-theme bg-page-bg/80 backdrop-blur-xl shadow-2xl"
            >
              {/* Top bar */}
              <div className="flex items-center justify-between px-5 py-3 border-b border-border-theme">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-[#f85149]/80" />
                  <div className="w-3 h-3 rounded-full bg-[#d29922]/80" />
                  <div className="w-3 h-3 rounded-full bg-[#28c840]/80" />
                </div>
                <button
                  onClick={handleClose}
                  aria-label="Close"
                  className="w-11 h-11 rounded-lg bg-white flex items-center justify-center text-gray-900 hover:scale-105 hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Content */}
              <div className="p-6 sm:p-8 overflow-y-auto flex-1">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-xl bg-surface-1 flex items-center justify-center flex-shrink-0">
                      {icon}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-text-primary">{title}</h3>
                      <p className="text-text-secondary text-sm">{subtitle}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {period && (
                      <span className="px-3 py-1.5 rounded-lg bg-surface-1 border border-border-theme text-text-secondary text-sm font-mono">
                        {period}
                      </span>
                    )}
                    {status && (
                      <span className="px-3 py-1.5 rounded-md text-xs font-bold border bg-surface-1 border-border-theme text-text-secondary">
                        {status.label}
                      </span>
                    )}
                  </div>
                </div>

                {longDescription && (
                  <div className="mb-6">
                    <p className="text-text-secondary text-sm leading-relaxed whitespace-pre-line">
                      {longDescription}
                    </p>
                  </div>
                )}

                {children}

                {technologies && technologies.length > 0 && (
                  <div className="mt-6">
                    <h4 className="text-xs font-bold text-text-primary mb-3 uppercase tracking-wider">{t.technologies}</h4>
                    <div className="flex flex-wrap gap-2">
                      {technologies.map((tech) => {
                        const techData = techIconMap[tech];
                        const TechIcon = techData?.icon;
                        return (
                          <span
                            key={tech}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-medium bg-surface-1 text-text-secondary border border-border-theme hover:bg-[#0d1117] transition-colors"
                          >
                            {TechIcon && <TechIcon size={12} style={{ color: techData.color }} />}
                            {tech}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
