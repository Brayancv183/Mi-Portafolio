"use client";

import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { MapPin, ArrowUpRight, Code2, Rocket, GraduationCap } from "lucide-react";
import Link from "next/link";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";

function AnimatedText({ text, delay = 0 }: { text: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <span ref={ref} className="inline-block overflow-hidden">
      {text.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ y: 100, opacity: 0 }}
          animate={isInView ? { y: 0, opacity: 1 } : {}}
          transition={{
            duration: 0.5,
            delay: delay + i * 0.03,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

function Counter({ value, label, delay = 0 }: { value: string; label: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className="text-center"
    >
      <p className="text-3xl sm:text-4xl font-bold text-white tracking-tight">{value}</p>
      <p className="text-[11px] font-mono uppercase tracking-widest text-white/30 mt-1">{label}</p>
    </motion.div>
  );
}

export function HomeAbout() {
  const ref = useRef(null);
  const { language } = useSettings();
  const t = translations[language].homeAbout;

  // Split headline for animated text
  const headlineWords = t.headline.split(" ");

  return (
    <section className="py-24 sm:py-32">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-8"
        >
          <div className="w-1.5 h-1.5 rounded-full bg-white/40" />
          <span className="text-[11px] font-mono uppercase tracking-widest text-white/30">
            {t.label}
          </span>
        </motion.div>

        {/* Main headline - animated word by word */}
        <div ref={ref} className="mb-16">
          <h2 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1]">
            {headlineWords.map((word, i) => (
              <span key={i}>
                <AnimatedText text={word} delay={i * 0.2} />
                {i < headlineWords.length - 1 && " "}
                {i === headlineWords.length - 2 && <br />}
              </span>
            ))}
          </h2>
        </div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-16">
          {/* Main description - spans 2 */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0 }}
            className="md:col-span-2 relative rounded-3xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm p-8 overflow-hidden group hover:border-white/[0.15] transition-colors duration-500"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-white/[0.04] to-transparent rounded-full blur-3xl" />
            <div className="relative">
              <p className="text-lg sm:text-xl text-white/60 leading-relaxed max-w-2xl">
                {t.description}
              </p>
              <div className="flex items-center gap-4 mt-8">
                <div className="flex items-center gap-2 text-white/30">
                  <MapPin size={14} />
                  <span className="text-sm">{t.location}</span>
                </div>
                <div className="w-px h-4 bg-white/10" />
                <div className="flex items-center gap-2 text-white/30">
                  <div className="w-2 h-2 rounded-full bg-white/40 animate-pulse" />
                  <span className="text-sm">
                    {t.availableToWork}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick links card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative rounded-3xl border border-white/[0.08] bg-white/[0.03] backdrop-blur-sm p-6 overflow-hidden hover:border-white/[0.15] transition-colors duration-500"
          >
            <div className="space-y-3">
              {t.quickLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center justify-between p-3 rounded-2xl hover:bg-white/[0.04] transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/[0.06] border border-white/[0.08] flex items-center justify-center">
                      {link.icon === "code" && <Code2 size={16} className="text-white/50" />}
                      {link.icon === "rocket" && <Rocket size={16} className="text-white/50" />}
                      {link.icon === "graduation" && <GraduationCap size={16} className="text-white/50" />}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-white">{link.label}</p>
                      <p className="text-[11px] text-white/30">
                        {t.viewMore}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight size={14} className="text-white/20 group-hover:text-white/50 transition-colors" />
                </Link>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 py-10 border-y border-white/[0.06]">
          {t.stats.map((stat, i) => (
            <Counter key={stat.label} value={stat.value} label={stat.label} delay={i * 0.1} />
          ))}
        </div>
      </div>
    </section>
  );
}
