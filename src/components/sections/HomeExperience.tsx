"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ChevronDown, ExternalLink, Briefcase } from "lucide-react";
import Link from "next/link";
import { experiences } from "@/data/experience";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";
import {
  SiReact, SiNextdotjs, SiNodedotjs, SiMongodb, SiTailwindcss, SiTypescript,
} from "react-icons/si";
import type { IconType } from "react-icons";

const techIconMap: Record<string, { icon: IconType; color: string }> = {
  React: { icon: SiReact, color: "#61DAFB" },
  "Next.js": { icon: SiNextdotjs, color: "#FFFFFF" },
  "Node.js": { icon: SiNodedotjs, color: "#339933" },
  MongoDB: { icon: SiMongodb, color: "#47A248" },
  "Tailwind CSS": { icon: SiTailwindcss, color: "#06B6D4" },
  TypeScript: { icon: SiTypescript, color: "#3178C6" },
};

function TechTag({ tech }: { tech: string }) {
  const entry = techIconMap[tech];
  const Icon = entry?.icon;
  return (
    <span className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[10px] font-mono rounded-md bg-surface-1 text-text-secondary border border-border-theme">
      {Icon && <Icon size={10} style={{ color: entry.color }} />}
      {tech}
    </span>
  );
}

export function HomeExperience() {
  const [open, setOpen] = useState<number | null>(null);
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
          className="text-center mb-16"
        >
          <p className="text-text-secondary text-xs font-mono mb-2">{t.home.experience.comment}</p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-text-primary">
            {t.home.experience.title}
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border-theme md:-translate-x-px" />

          {experiences.map((exp, index) => {
            const isOpen = open === index;
            const isLeft = index % 2 === 0;

            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`relative flex items-start mb-12 last:mb-0 md:items-center ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot on timeline */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-text-primary border-2 border-border-theme -translate-x-1.5 md:-translate-x-1.5 mt-6 md:mt-0 z-10" />

                {/* Card */}
                <div className={`ml-10 md:ml-0 md:w-[calc(50%-2rem)] ${
                  isLeft ? "md:pr-8" : "md:pl-8"
                }`}>
                  <div className="relative z-20">
                    <div
                      className="rounded-2xl border border-border-theme overflow-hidden transition-all duration-300"
                      style={{ borderColor: isOpen ? "#8b949e30" : undefined }}
                    >
                      <button
                        onClick={() => setOpen(isOpen ? null : index)}
                        className="w-full flex items-center justify-between p-4 sm:p-5 bg-surface-0 hover:bg-surface-1 transition-colors"
                      >
                        <div className="flex items-start gap-3 text-left">
                          <div className="w-9 h-9 rounded-xl bg-surface-1 border border-border-theme flex items-center justify-center flex-shrink-0">
                            <Briefcase size={14} className="text-text-secondary" />
                          </div>
                          <div>
                            <p className="text-text-primary text-sm font-semibold">{exp.position}</p>
                            <p className="text-text-secondary text-xs">{exp.company}</p>
                            <p className="text-text-secondary text-[10px] font-mono mt-0.5">{exp.period}</p>
                          </div>
                        </div>
                        <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
                          <ChevronDown size={16} className="text-text-secondary" />
                        </motion.div>
                      </button>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                            className="overflow-hidden"
                          >
                            <div className="px-4 sm:px-5 pb-5 pt-1 border-t border-border-theme/50">
                              <p className="text-text-secondary text-[10px] font-medium uppercase tracking-wider mb-2 mt-3">{t.home.experience.learned}</p>
                              <ul className="space-y-1.5">
                                {exp.description.map((desc, i) => (
                                  <li key={i} className="text-text-secondary text-xs flex items-start gap-2">
                                    <span className="text-text-secondary mt-0.5">▹</span>
                                    {desc}
                                  </li>
                                ))}
                              </ul>
                              <div className="flex flex-wrap gap-1.5 mt-3">
                                {exp.technologies.map((tech) => (
                                  <TechTag key={tech} tech={tech} />
                                ))}
                              </div>
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link href="/experiencia" className="inline-flex items-center gap-1.5 text-xs font-medium text-text-primary hover:text-text-secondary transition-colors">
            {t.home.experience.viewFull} <ExternalLink size={11} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
