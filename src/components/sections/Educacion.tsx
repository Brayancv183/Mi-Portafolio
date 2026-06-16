"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { KineticText } from "@/components/KineticText";
import { education } from "@/data/education";
import { GraduationCap, BookOpen, Award, MapPin, ExternalLink, ChevronRight } from "lucide-react";
import Image from "next/image";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";

type Translation = typeof translations["es"] | typeof translations["en"];

function getStatusConfig(status: string, t: Translation) {
  if (status === "en curso") {
    return { color: "#d29922", bg: "bg-[#d29922]/10", border: "border-[#d29922]/30", text: "text-[#d29922]", label: t.common.inProgress, icon: BookOpen };
  }
  if (status === "certificado") {
    return { color: "#79c0ff", bg: "bg-[#79c0ff]/10", border: "border-[#79c0ff]/30", text: "text-[#79c0ff]", label: t.common.certified, icon: Award };
  }
  return { color: "#3fb950", bg: "bg-[#3fb950]/10", border: "border-[#3fb950]/30", text: "text-[#3fb950]", label: t.common.completed, icon: GraduationCap };
}

function SkillTag({ skill }: { skill: string }) {
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-md text-[11px] font-mono font-medium bg-surface-1 text-text-secondary border border-border-theme hover:bg-[#0d1117] transition-colors cursor-default">
      {skill}
    </span>
  );
}

function EducationCard({ item, index }: { item: typeof education[0]; index: number }) {
  const [expanded, setExpanded] = useState(false);
  const [imgError, setImgError] = useState(false);
  const { language } = useSettings() as { language: "es" | "en" };
  const t = translations[language];
  const status = getStatusConfig(item.status, t);
  const StatusIcon = status.icon;
  const imageSource = item.image || "";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="relative"
    >
      {/* Card */}
      <div className="relative rounded-2xl border border-border-theme bg-surface-0 overflow-hidden group hover:border-text-primary/10 transition-all duration-500">
        {/* Status dot top-left corner */}
        <div className="absolute top-4 left-4 z-10 flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: status.color }} />
          <span className={`text-[11px] font-bold ${status.text}`}>{status.label}</span>
        </div>

        <div className="flex flex-col sm:flex-row">
          {/* Image side */}
          <div className="relative w-full sm:w-56 md:w-72 h-48 sm:min-h-[280px] flex-shrink-0 bg-surface-1 overflow-hidden">
            {imageSource && !imgError ? (
              <>
                <Image
                  src={imageSource}
                  alt={item.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, 288px"
                  onError={() => setImgError(true)}
                />
                <div className="absolute inset-0 bg-gradient-to-r from-surface-0/50 to-transparent sm:bg-gradient-to-r sm:from-surface-0/80 sm:to-transparent" />
              </>
            ) : (
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 p-6">
                <span className="text-3xl sm:text-4xl font-bold tracking-tight text-text-primary/10">
                  {item.institution.split(" ").map(w => w[0]).filter(Boolean).slice(0, 4).join("")}
                </span>
                <div className="flex items-center gap-1.5">
                  <StatusIcon size={11} style={{ color: `${status.color}35` }} />
                  <span className="text-[9px] font-mono tracking-wider text-text-primary/20">
                    {item.institution.length > 20 ? item.institution.substring(0, 20) + "..." : item.institution}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Content */}
          <div className="flex-1 p-5 sm:p-6 min-w-0">
            {/* Institution + Icon */}
            <div className="flex items-center gap-2 mb-2">
              <div className="w-6 h-6 rounded-lg flex items-center justify-center flex-shrink-0" style={{ backgroundColor: `${status.color}15` }}>
                <StatusIcon size={13} style={{ color: status.color }} />
              </div>
              <span className="text-xs" style={{ color: status.color }}>{item.institution}</span>
            </div>

            {/* Title */}
            <h3 className="text-lg sm:text-xl font-bold text-text-primary mb-2">
              {item.title}
            </h3>

            {/* Location + Date */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mb-3 text-text-secondary text-xs">
              {item.location && (
                <span className="flex items-center gap-1">
                  <MapPin size={11} />
                  {item.location}
                </span>
              )}
              {item.date && (
                <span className="font-mono">{item.date}</span>
              )}
            </div>

            {/* Description */}
            <p className="text-text-secondary text-sm leading-relaxed mb-4">
              {item.description}
            </p>

            {/* Experience — collapsible */}
            {item.experience && (
              <div className="mb-4">
                <button
                  onClick={() => setExpanded(!expanded)}
                  className="flex items-center gap-1.5 text-xs font-medium mb-2 text-text-primary hover:text-text-primary/80 transition-colors"
                >
                  <ChevronRight size={12} className={`transition-transform duration-200 ${expanded ? "rotate-90" : ""}`} />
                  {expanded ? t.education.hideExperience : t.education.showExperience}
                </button>
                {expanded && (
                  <motion.p
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="text-text-secondary text-sm leading-relaxed italic border-l-2 border-text-primary/20 pl-4"
                  >
                    {item.experience}
                  </motion.p>
                )}
              </div>
            )}

            {/* Skills */}
            {item.skills && item.skills.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-4">
                {item.skills.map((skill) => (
                  <SkillTag key={skill} skill={skill} />
                ))}
              </div>
            )}

            {/* Site button */}
            {item.url && (
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-text-primary/10 text-xs font-medium text-text-primary hover:bg-text-primary/5 transition-all"
              >
                <ExternalLink size={13} />
                <span>{t.common.viewSite}</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Educacion() {
  const { language } = useSettings() as { language: "es" | "en" };
  const t = translations[language];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Orbit bg */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg width="600" height="600" viewBox="0 0 600 600" className="opacity-10" aria-hidden="true">
          <circle cx="300" cy="300" r="120" fill="none" stroke="var(--color-border-theme, #30363d)" strokeWidth="0.5" strokeDasharray="4 4">
            <animateTransform attributeName="transform" type="rotate" from="0 300 300" to="360 300 300" dur="40s" repeatCount="indefinite" />
          </circle>
          <circle cx="300" cy="300" r="200" fill="none" stroke="var(--color-border-theme, #30363d)" strokeWidth="0.5" strokeDasharray="4 4">
            <animateTransform attributeName="transform" type="rotate" from="360 300 300" to="0 300 300" dur="60s" repeatCount="indefinite" />
          </circle>
          <circle cx="300" cy="300" r="280" fill="none" stroke="var(--color-border-theme, #30363d)" strokeWidth="0.5" strokeDasharray="4 4">
            <animateTransform attributeName="transform" type="rotate" from="0 300 300" to="360 300 300" dur="80s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h1 className="text-4xl sm:text-7xl md:text-8xl font-bold tracking-tight text-text-primary mb-4">
            <KineticText text={t.sections.education} whileInView />
          </h1>
          <p className="text-text-secondary text-sm max-w-md mx-auto">
            {t.education.subtitle}
          </p>
        </motion.div>

        {/* Cards */}
        <div className="space-y-6">
          {education.map((item, index) => (
            <EducationCard key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
