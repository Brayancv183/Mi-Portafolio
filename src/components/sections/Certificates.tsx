"use client";

import { motion, useMotionValue, useTransform, useSpring } from "motion/react";
import { useRef } from "react";
import { KineticText } from "@/components/KineticText";
import { certificates } from "@/data/certificates";
import { Award, ExternalLink, Clock, Hash, ArrowUpRight } from "lucide-react";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";

type Translation = typeof translations["es"] | typeof translations["en"];

function CertCard({
  cert,
  index,
  t,
  language,
}: {
  cert: (typeof certificates)[0];
  index: number;
  t: Translation;
  language: "es" | "en";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [8, -8]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-8, 8]), {
    stiffness: 300,
    damping: 30,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative"
    >
      <div className="relative h-full rounded-3xl border border-card-border bg-card-bg backdrop-blur-sm overflow-hidden transition-all duration-500 hover:border-card-border hover:bg-card-bg">
        {/* Gradient accent */}
        <div className="absolute top-0 right-0 w-48 h-48 bg-gradient-to-bl from-text-primary/[0.04] to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

        <div className="relative p-6 sm:p-8 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="w-12 h-12 rounded-2xl bg-text-primary/[0.06] border border-card-border flex items-center justify-center">
              <Award size={20} className="text-text-primary/50" />
            </div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 15 }}
              className="w-8 h-8 rounded-full bg-text-primary/[0.06] border border-card-border flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <ArrowUpRight size={14} className="text-text-primary/50" />
            </motion.div>
          </div>

          {/* Organization */}
          <p className="text-[11px] font-mono uppercase tracking-widest text-text-primary/30 mb-2">
            {cert.organization}
          </p>

          {/* Name */}
          <h3 className="text-lg sm:text-xl font-semibold text-text-primary leading-snug mb-4">
            {cert.name}
          </h3>

          {/* Summary */}
          <p className="text-sm text-text-primary/35 leading-relaxed mb-auto">
            {cert.summary}
          </p>

          {/* Skills */}
          <div className="flex flex-wrap gap-1.5 mt-6">
            {cert.skills.slice(0, 3).map((skill) => (
              <span
                key={skill}
                className="px-2.5 py-1 text-[10px] font-mono rounded-full bg-text-primary/[0.04] text-text-primary/35 border border-card-border"
              >
                {skill}
              </span>
            ))}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-6 pt-4 border-t border-card-border">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5 text-[11px] text-text-primary/30 font-mono">
                <Clock size={10} />
                {cert.date}
              </span>
              {cert.hours && (
                <span className="flex items-center gap-1 text-[10px] text-text-primary/20 font-mono">
                  <Hash size={9} />
                  {cert.hours}
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              <a
                href={cert.pdfFile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-full font-semibold text-gray-900 bg-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] text-[11px]"
              >
                <ExternalLink size={11} />
                {t.common.viewCertificate}
              </a>
              {cert.verifyUrl && (
                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2.5 min-h-[44px] rounded-full text-[11px] font-medium border border-card-border text-text-primary/40 hover:text-text-primary/70 hover:bg-text-primary/[0.04] transition-all duration-300"
                >
                  <ExternalLink size={10} />
                  {t.certificates.verify}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function Certificates() {
  const { language } = useSettings() as { language: "es" | "en" };
  const t = translations[language];

  return (
    <section className="py-24 relative overflow-hidden">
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
            <KineticText text={t.sections.certificates} whileInView />
          </h1>
          <p className="text-text-primary/30 text-sm max-w-md mx-auto">
            {t.home.certificates.description}
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid gap-5 sm:grid-cols-2">
          {certificates.map((cert, index) => (
            <CertCard key={cert.id} cert={cert} index={index} t={t} language={language} />
          ))}
        </div>
      </div>
    </section>
  );
}
