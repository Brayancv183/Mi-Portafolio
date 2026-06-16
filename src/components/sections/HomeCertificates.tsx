"use client";

import { motion, useMotionValue, useTransform, useSpring } from "motion/react";
import { useRef } from "react";
import { Award, ArrowUpRight, ExternalLink } from "lucide-react";
import Link from "next/link";
import { certificates } from "@/data/certificates";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";

function CertCard({
  cert,
  index,
  className = "",
}: {
  cert: (typeof certificates)[0];
  index: number;
  className?: string;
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
      className={`group relative ${className}`}
    >
      <div className="relative h-full rounded-3xl border border-text-primary/[0.08] bg-text-primary/[0.03] backdrop-blur-sm overflow-hidden transition-colors duration-500 hover:border-text-primary/[0.15]">
        {/* Subtle gradient overlay on hover */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none bg-gradient-to-br from-text-primary/[0.04] via-transparent to-transparent" />

        <div className="relative p-6 sm:p-8 h-full flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div className="w-12 h-12 rounded-2xl bg-text-primary/[0.06] border border-text-primary/[0.08] flex items-center justify-center">
              <Award size={20} className="text-text-primary/50" />
            </div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 15 }}
              className="w-8 h-8 rounded-full bg-text-primary/[0.06] border border-text-primary/[0.08] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <ArrowUpRight size={14} className="text-text-primary/50" />
            </motion.div>
          </div>

          {/* Organization */}
          <p className="text-[11px] font-mono uppercase tracking-widest text-text-primary/30 mb-2">
            {cert.organization}
          </p>

          {/* Name */}
          <h3 className="text-lg sm:text-xl font-semibold text-text-primary leading-snug mb-auto">
            {cert.name}
          </h3>

          {/* Footer */}
          <div className="flex items-center justify-between mt-8 pt-4 border-t border-text-primary/[0.06]">
            <span className="text-xs text-text-primary/30 font-mono">{cert.date}</span>
            {cert.hours && (
              <span className="text-[10px] text-text-primary/20 font-mono">{cert.hours}</span>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function FeaturedCert({
  cert,
  index,
  t,
}: {
  cert: (typeof certificates)[0];
  index: number;
  t: (typeof translations)["es"] | (typeof translations)["en"];
}) {
  const ref = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [6, -6]), {
    stiffness: 300,
    damping: 30,
  });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-6, 6]), {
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
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="group relative col-span-1 md:col-span-2"
    >
      <div className="relative h-full min-h-[320px] rounded-3xl border border-text-primary/[0.08] bg-text-primary/[0.03] backdrop-blur-sm overflow-hidden transition-colors duration-500 hover:border-text-primary/[0.15]">
        {/* Gradient accent */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-text-primary/[0.04] to-transparent rounded-full blur-3xl" />

        <div className="relative p-8 sm:p-10 h-full flex flex-col sm:flex-row gap-8">
          {/* Left side */}
          <div className="flex-1 flex flex-col">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-text-primary/[0.06] border border-text-primary/[0.08] flex items-center justify-center">
                <Award size={18} className="text-text-primary/50" />
              </div>
              <p className="text-[10px] font-mono uppercase tracking-widest text-text-primary/30">
                {t.home.certificates.featured}
              </p>
            </div>

            <p className="text-[11px] font-mono uppercase tracking-widest text-text-primary/30 mb-2">
              {cert.organization}
            </p>

            <h3 className="text-2xl sm:text-3xl font-semibold text-text-primary leading-snug mb-4">
              {cert.name}
            </h3>

            <p className="text-sm text-text-primary/40 leading-relaxed mb-auto max-w-md">
              {cert.summary}
            </p>

            {/* Skills */}
            <div className="flex flex-wrap gap-2 mt-6">
              {cert.skills.slice(0, 4).map((skill) => (
                <span
                  key={skill}
                  className="px-3 py-1 text-[11px] font-mono rounded-full bg-text-primary/[0.04] text-text-primary/40 border border-text-primary/[0.06]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

          {/* Right side - Action */}
          <div className="flex flex-col items-start sm:items-end justify-between">
            <div className="flex items-center gap-2">
              <a
                href={cert.pdfFile}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-semibold text-gray-900 bg-white transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] text-xs"
              >
                <ExternalLink size={12} />
                {t.common.viewCertificate}
              </a>
            </div>

            <div className="mt-6 sm:mt-auto text-right">
              <p className="text-xs text-text-primary/30 font-mono">{cert.date}</p>
              {cert.hours && (
                <p className="text-[10px] text-text-primary/20 font-mono mt-1">{cert.hours}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function HomeCertificates() {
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
          <p className="text-text-primary/30 text-xs font-mono mb-3 tracking-widest uppercase">
            {t.home.certificates.comment}
          </p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-text-primary">
            {t.home.certificates.title}
          </h2>
          <p className="mt-4 text-text-primary/30 text-sm max-w-md mx-auto">
            {t.home.certificates.description}
          </p>
        </motion.div>

        {/* Featured cert - full width */}
        <div className="mb-4">
          <FeaturedCert cert={certificates[0]} index={0} t={t} />
        </div>

        {/* Grid of smaller certs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {certificates.slice(1, 4).map((cert, index) => (
            <CertCard key={cert.id} cert={cert} index={index + 1} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mt-10"
        >
          <Link
            href="/certificados"
            className="inline-flex items-center gap-2 text-sm text-text-primary/40 hover:text-text-primary/70 transition-colors duration-300"
          >
            {t.home.certificates.viewAll}
            <ArrowUpRight size={14} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
