"use client";

import { motion, type Variants } from "motion/react";
import { Download } from "lucide-react";
import { KineticText } from "@/components/KineticText";
import { ContactButton } from "@/components/ContactButton";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";

const heroContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.5,
    },
  },
};

const heroItem: Variants = {
  hidden: { opacity: 0, y: 30, filter: "blur(4px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
};

const lineReveal: Variants = {
  hidden: { scaleX: 0, opacity: 0 },
  visible: {
    scaleX: 1,
    opacity: 1,
    transition: {
      duration: 1,
      ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number],
    },
  },
};

export function Hero() {
  const { language } = useSettings();
  const t = translations[language].hero;

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated grid background */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.03 }}
        transition={{ duration: 2, delay: 0.2 }}
        className="absolute inset-0"
        style={{
          backgroundImage: `
            linear-gradient(rgba(63, 185, 80, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(63, 185, 80, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Content */}
      <motion.div
        variants={heroContainer}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 sm:px-6 max-w-4xl mx-auto"
      >
        {/* Terminal prompt */}
        <motion.div
          variants={heroItem}
          className="mb-8 flex items-center justify-center gap-2 text-sm font-mono text-[#3fb950]"
        >
          <span className="text-[#8b949e]">$</span>
          <span>whoami</span>
          <motion.span
            animate={{ opacity: [1, 0] }}
            transition={{ duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
            className="inline-block w-2 h-4 bg-[#3fb950]"
          />
        </motion.div>

        {/* Decorative line top */}
        <motion.div
          variants={lineReveal}
          className="w-24 h-px bg-gradient-to-r from-transparent via-[#3fb950] to-transparent mx-auto mb-8"
        />

        {/* Name with Kinetic Text */}
        <motion.div variants={heroItem} className="mb-6">
          <h1 className="text-4xl sm:text-7xl md:text-8xl font-bold tracking-tight text-white">
            <KineticText text="Brayan Chaux" />
          </h1>
        </motion.div>

        {/* Role */}
        <motion.p
          variants={heroItem}
          className="text-lg sm:text-xl md:text-2xl text-text-secondary font-medium mb-4"
        >
          {t.role}
        </motion.p>

        {/* Location */}
        <motion.p
          variants={heroItem}
          className="text-sm sm:text-base text-text-secondary/70 mb-10 font-mono"
        >
          <span className="text-[#3fb950]">{"//"}</span> {t.location} 🇨🇴
        </motion.p>

        {/* Buttons */}
        <motion.div variants={heroItem} className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {/* Download CV button */}
          <a
            href="/Brayan_Chaux_HojaDeVida.docx"
            download
            className="group inline-flex items-center gap-3 px-8 py-4 rounded-xl font-mono text-sm font-semibold text-[#0a0a0a] bg-[#3fb950] transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(63,185,80,0.4)] hover:bg-[#46d954]"
          >
            <Download className="w-4 h-4 transition-transform duration-300 group-hover:-translate-y-1" />
            <span>{t.cv}</span>
            <span className="text-[#0a0a0a]/60 text-xs">{"→"}</span>
          </a>

          {/* Contact button */}
          <ContactButton size="lg">
            {t.contact}
          </ContactButton>
        </motion.div>

        {/* Decorative line bottom */}
        <motion.div
          variants={lineReveal}
          className="w-24 h-px bg-gradient-to-r from-transparent via-[#3fb950] to-transparent mx-auto mt-12"
        />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-text-secondary font-mono text-xs"
        >
          <span className="text-[#3fb950]">{t.scrollDown}</span>
          <motion.div
            animate={{ y: [0, 4, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden="true"
            >
              <path d="M12 5v14M19 12l-7 7-7-7" />
            </svg>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
}
