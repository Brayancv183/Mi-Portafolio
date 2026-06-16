"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { KineticText } from "@/components/KineticText";
import { Code, Database, Smartphone, GitBranch, Brain, Pointer } from "lucide-react";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";

const skillsData = [
  {
    icon: Code,
    title: "Frontend",
    initialText: "Frontend",
    descriptionKey: "frontendDesc" as const,
    techs: ["React", "Next.js", "Tailwind CSS", "TypeScript", "Framer Motion"],
    gradient: "linear-gradient(135deg, #3fb950, #2ea043, #238636)",
  },
  {
    icon: Database,
    title: "Backend",
    initialText: "Backend",
    descriptionKey: "backendDesc" as const,
    techs: ["Node.js", "Python", "Laravel", "PHP", "Express"],
    gradient: "linear-gradient(135deg, #79c0ff, #58a6ff, #388bfd)",
  },
  {
    icon: Smartphone,
    title: "Mobile",
    initialText: "Mobile",
    descriptionKey: "mobileDesc" as const,
    techs: ["Flutter", "Dart"],
    gradient: "linear-gradient(135deg, #d2a8ff, #bc8cff, #a371f7)",
  },
  {
    icon: Database,
    title: "Bases de Datos",
    initialText: "Bases de Datos",
    descriptionKey: "databasesDesc" as const,
    techs: ["MySQL", "PostgreSQL", "MongoDB"],
    gradient: "linear-gradient(135deg, #ffa657, #f0883e, #db6d28)",
  },
  {
    icon: GitBranch,
    title: "Herramientas",
    initialText: "Herramientas",
    descriptionKey: "toolsDesc" as const,
    techs: ["Git", "GitHub", "VS Code", "Figma"],
    gradient: "linear-gradient(135deg, #f85149, #da3633, #b62324)",
  },
  {
    icon: Brain,
    title: "IA & ML",
    initialText: "IA & ML",
    descriptionKey: "aiDesc" as const,
    techs: ["Prompt Engineering", "Groq API", "IA Generativa"],
    gradient: "linear-gradient(135deg, #d29922, #bb8009, #9e6a03)",
  },
];

type Translation = typeof translations["es"] | typeof translations["en"];

function GlowingSwapCard({ skill, index, t }: { skill: typeof skillsData[0]; index: number; t: Translation }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"
        style={{ backgroundImage: skill.gradient }}
      />
      <div
        className="absolute -inset-0.5 rounded-2xl opacity-0 group-hover:opacity-70 transition-opacity duration-500"
        style={{ backgroundImage: skill.gradient }}
      />

      <div className="relative h-full rounded-2xl bg-surface-0 border border-border-theme group-hover:border-transparent transition-all duration-500 p-5 overflow-hidden">
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 blur-xl"
          style={{ backgroundImage: skill.gradient }}
        />

        <div className="relative z-10">
          <div
            className="w-10 h-10 rounded-lg flex items-center justify-center mb-4"
            style={{ backgroundColor: `${skill.gradient.includes('#3fb950') ? '#3fb950' : skill.gradient.includes('#79c0ff') ? '#79c0ff' : skill.gradient.includes('#d2a8ff') ? '#d2a8ff' : skill.gradient.includes('#ffa657') ? '#ffa657' : skill.gradient.includes('#f85149') ? '#f85149' : '#d29922'}15` }}
          >
            <skill.icon size={20} style={{ color: skill.gradient.includes('#3fb950') ? '#3fb950' : skill.gradient.includes('#79c0ff') ? '#79c0ff' : skill.gradient.includes('#d2a8ff') ? '#d2a8ff' : skill.gradient.includes('#ffa657') ? '#ffa657' : skill.gradient.includes('#f85149') ? '#f85149' : '#d29922' }} />
          </div>

          <div className="min-h-[80px] mb-4">
            <AnimatePresence mode="wait">
              {!isHovered ? (
                <motion.h4
                  key="initial"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="text-text-primary font-bold text-lg"
                >
                  {skill.initialText}
                </motion.h4>
              ) : (
                <motion.p
                  key="final"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  className="text-[#c9d1d9] text-sm leading-relaxed"
                >
                  {(t.about as Record<string, string>)[skill.descriptionKey]}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {skill.techs.map((tech) => (
              <span
                key={tech}
                className="px-2 py-1 text-[10px] font-mono rounded bg-surface-1 text-text-secondary border border-border-theme"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function About() {
  const { language } = useSettings();
  const t = translations[language];

  return (
    <section className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl sm:text-7xl md:text-8xl font-bold tracking-tight text-text-primary mb-4">
            <KineticText text={t.sections.about} whileInView />
          </h1>
        </motion.div>

        {/* Photo + Description */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          {/* Photo */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="w-64 h-64 sm:w-72 sm:h-72 rounded-2xl border-2 border-dashed border-border-theme bg-surface-0 flex flex-col items-center justify-center gap-4 hover:border-[#3fb950]/50 transition-all duration-300">
                <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="#3fb950" strokeWidth="1" className="opacity-40">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
                <div className="text-center">
                  <span className="text-sm text-text-secondary font-mono block">{t.about.photoPlaceholder}</span>
                  <span className="text-xs text-[#666]">{t.about.photoComingSoon}</span>
                </div>
              </div>
              <div className="absolute -top-2 -left-2 w-4 h-4 border-t-2 border-l-2 border-[#3fb950]" />
              <div className="absolute -top-2 -right-2 w-4 h-4 border-t-2 border-r-2 border-[#3fb950]" />
              <div className="absolute -bottom-2 -left-2 w-4 h-4 border-b-2 border-l-2 border-[#3fb950]" />
              <div className="absolute -bottom-2 -right-2 w-4 h-4 border-b-2 border-r-2 border-[#3fb950]" />
            </div>
          </motion.div>

          {/* Description */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold text-text-primary mb-2">
                Brayan Chaux
              </h3>
              <p className="text-[#3fb950] font-mono text-sm">
                {t.about.role}
              </p>
            </div>

            <p className="text-[#c9d1d9] text-base leading-relaxed" dangerouslySetInnerHTML={{ __html: t.about.bio1 }} />

            <p className="text-text-secondary text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: t.about.bio2 }} />

            <p className="text-text-secondary text-sm leading-relaxed" dangerouslySetInnerHTML={{ __html: t.about.bio3 }} />

            <div className="flex flex-wrap gap-3 pt-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-0 border border-border-theme">
                <div className="w-2 h-2 rounded-full bg-[#3fb950]" />
                <span className="text-xs text-text-secondary">{t.about.semester}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-0 border border-border-theme">
                <div className="w-2 h-2 rounded-full bg-[#79c0ff]" />
                <span className="text-xs text-text-secondary">{t.about.institution}</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface-0 border border-border-theme">
                <div className="w-2 h-2 rounded-full bg-[#d29922]" />
                <span className="text-xs text-text-secondary">{t.about.region}</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Skills Cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center justify-center gap-4 mb-8">
            <h3 className="text-4xl sm:text-7xl md:text-8xl font-bold tracking-tight text-text-primary">
              <KineticText text={t.sections.aboutSkills} whileInView />
            </h3>
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="flex-shrink-0"
            >
              <Pointer size={32} className="text-text-primary/40" />
            </motion.div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {skillsData.map((skill, index) => (
              <GlowingSwapCard key={skill.title} skill={skill} index={index} t={t} />
            ))}
          </div>
        </motion.div>

        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex justify-center mt-12"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-border-theme bg-surface-0">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3fb950] opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#3fb950]" />
            </span>
            <span className="text-sm text-[#3fb950] font-medium">
              {t.common.availableToWork}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
