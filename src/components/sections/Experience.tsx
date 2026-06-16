"use client";

import { motion } from "motion/react";
import { KineticText } from "@/components/KineticText";
import { ExpandableCard } from "@/components/ExpandableCard";
import { experiences } from "@/data/experience";
import { Briefcase, Play } from "lucide-react";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";

export function Experience() {
  const { language } = useSettings();
  const t = translations[language];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Orbit bg */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg width="600" height="600" viewBox="0 0 600 600" className="opacity-10" aria-hidden="true">
          <circle cx="300" cy="300" r="120" fill="none" stroke="#30363d" strokeWidth="0.5" strokeDasharray="4 4">
            <animateTransform attributeName="transform" type="rotate" from="0 300 300" to="360 300 300" dur="40s" repeatCount="indefinite" />
          </circle>
          <circle cx="300" cy="300" r="200" fill="none" stroke="#30363d" strokeWidth="0.5" strokeDasharray="4 4">
            <animateTransform attributeName="transform" type="rotate" from="360 300 300" to="0 300 300" dur="60s" repeatCount="indefinite" />
          </circle>
          <circle cx="300" cy="300" r="280" fill="none" stroke="#30363d" strokeWidth="0.5" strokeDasharray="4 4">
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
            <KineticText text={t.sections.experience} whileInView />
          </h1>
          <p className="text-text-secondary text-sm max-w-md mx-auto">
            {t.home.experience.subtitle}
          </p>
        </motion.div>

        {/* Play Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center mb-12"
        >
          <button aria-label={t.home.experience.viewJourney} className="group inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-gray-900 bg-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]">
            <Play className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" fill="currentColor" />
            {t.home.experience.viewJourney}
          </button>
        </motion.div>

        {/* Expandable Cards */}
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ExpandableCard
                title={exp.position}
                subtitle={exp.company}
                description={exp.description.join("\n")}
                longDescription={t.experience.longDescription}
                icon={<Briefcase size={20} className="text-text-secondary" />}
                technologies={exp.technologies}
                period={exp.period}
                status={{ color: "#8b949e", label: t.common.active }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
