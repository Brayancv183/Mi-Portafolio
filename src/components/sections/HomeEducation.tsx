"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";
import Link from "next/link";
import { education } from "@/data/education";
import { WobbleCard } from "@/components/ui/wobble-card";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";

const selectedEducations = [
  education[0], // Ingeniería de Software
  education[3], // Inglés Técnico
  education[4], // Bootcamp IA
];

export function HomeEducation() {
  const [open, setOpen] = useState<number | null>(null);
  const active = education.filter((e) => e.status === "en curso");
  const { language } = useSettings();
  const t = translations[language];

  return (
    <section className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-text-muted text-xs font-mono mb-2">{t.home.education.comment}</p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-text-primary">
            {t.home.education.title}
          </h2>
        </motion.div>

        {active.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-surface-1 border border-border-theme mb-8 max-w-md mx-auto"
          >
            <span className="w-2 h-2 rounded-full bg-text-primary animate-pulse" />
            <span className="text-text-primary text-xs font-medium">
              {active[0].title} — {active[0].institution}
            </span>
          </motion.div>
        )}

        {/* 3 WobbleCards - gray, black, white */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 max-w-7xl mx-auto w-full">
          {/* Card 1 - Ingeniería - GRAY — full width on mobile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0 }}
            className="col-span-2 lg:col-span-1"
          >
            <WobbleCard containerClassName="col-span-1 min-h-[350px] bg-neutral-800">
              <EducationContent edu={selectedEducations[0]} isOpen={open === 0} onToggle={() => setOpen(open === 0 ? null : 0)} />
            </WobbleCard>
          </motion.div>

          {/* Card 2 - Inglés - BLACK */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="col-span-1"
          >
            <WobbleCard containerClassName="col-span-1 min-h-[350px] bg-neutral-950">
              <EducationContent edu={selectedEducations[1]} isOpen={open === 1} onToggle={() => setOpen(open === 1 ? null : 1)} />
            </WobbleCard>
          </motion.div>

          {/* Card 3 - Bootcamp - WHITE */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="col-span-1"
          >
            <WobbleCard containerClassName="col-span-1 min-h-[350px] bg-white">
              <EducationContentWhite edu={selectedEducations[2]} isOpen={open === 2} onToggle={() => setOpen(open === 2 ? null : 2)} />
            </WobbleCard>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >
          <Link href="/educacion" className="inline-flex items-center gap-1.5 text-xs font-medium text-text-primary hover:text-text-secondary transition-colors">
            {t.home.education.viewFull} <ExternalLink size={11} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

function EducationContent({
  edu,
  isOpen,
  onToggle,
}: {
  edu: typeof education[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="max-w-xs">
      <div className="flex items-center justify-between gap-3 mb-2">
        <h3 className="text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-white">
          {edu.title}
        </h3>
        <button
          onClick={onToggle}
          className="flex-shrink-0 p-1 rounded-lg hover:bg-white/10 transition-colors"
        >
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown size={14} className="text-neutral-400" />
          </motion.div>
        </button>
      </div>
      <p className="mt-4 text-left text-base/6 text-neutral-200">
        {edu.institution}
      </p>
      <p className="text-left text-sm text-neutral-400 font-mono mt-1">
        {edu.date}
      </p>

      <AnimatePresence>
        {isOpen && edu.description && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-left text-sm/6 text-neutral-300">
              {edu.description}
            </p>
            {edu.skills && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {edu.skills.slice(0, 4).map((skill) => (
                  <span key={skill} className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-white/10 text-neutral-300 border border-white/10">
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function EducationContentWhite({
  edu,
  isOpen,
  onToggle,
}: {
  edu: typeof education[0];
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="max-w-xs">
      <div className="flex items-center justify-between gap-3 mb-2">
        <h3 className="text-left text-balance text-base md:text-xl lg:text-3xl font-semibold tracking-[-0.015em] text-black">
          {edu.title}
        </h3>
        <button
          onClick={onToggle}
          className="flex-shrink-0 p-1 rounded-lg hover:bg-black/10 transition-colors"
        >
          <motion.div animate={{ rotate: isOpen ? 180 : 0 }} transition={{ duration: 0.2 }}>
            <ChevronDown size={14} className="text-neutral-500" />
          </motion.div>
        </button>
      </div>
      <p className="mt-4 text-left text-base/6 text-neutral-700">
        {edu.institution}
      </p>
      <p className="text-left text-sm text-neutral-500 font-mono mt-1">
        {edu.date}
      </p>

      <AnimatePresence>
        {isOpen && edu.description && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="mt-4 text-left text-sm/6 text-neutral-600">
              {edu.description}
            </p>
            {edu.skills && (
              <div className="flex flex-wrap gap-1.5 mt-3">
                {edu.skills.slice(0, 4).map((skill) => (
                  <span key={skill} className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-black/5 text-neutral-600 border border-black/10">
                    {skill}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
