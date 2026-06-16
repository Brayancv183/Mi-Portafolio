"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Home, ArrowLeft, Terminal } from "lucide-react";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";

function GlitchText({ text }: { text: string }) {
  return (
    <span className="relative inline-block">
      <span className="relative z-10">{text}</span>
      <span
        className="absolute top-0 left-0 text-[#ff0000] opacity-80 z-0"
        style={{
          animation: "glitch-1 2s infinite linear alternate-reverse",
          clipPath: "polygon(0 0, 100% 0, 100% 45%, 0 45%)",
        }}
        aria-hidden="true"
      >
        {text}
      </span>
      <span
        className="absolute top-0 left-0 text-[#00ffff] opacity-80 z-0"
        style={{
          animation: "glitch-2 2s infinite linear alternate-reverse",
          clipPath: "polygon(0 55%, 100% 55%, 100% 100%, 0 100%)",
        }}
        aria-hidden="true"
      >
        {text}
      </span>
    </span>
  );
}

function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
  const [displayText, setDisplayText] = useState("");
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    let charIndex = 0;

    const startTyping = () => {
      timeout = setTimeout(() => {
        const type = () => {
          if (charIndex < text.length) {
            setDisplayText(text.slice(0, charIndex + 1));
            charIndex++;
            timeout = setTimeout(type, 50 + Math.random() * 50);
          }
        };
        type();
      }, delay);
    };

    startTyping();
    return () => clearTimeout(timeout);
  }, [text, delay]);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(interval);
  }, []);

  return (
    <span>
      {displayText}
      <span
        className={`inline-block w-2 h-5 bg-[#3fb950] ml-1 align-middle ${
          showCursor ? "opacity-100" : "opacity-0"
        }`}
        style={{ animation: "blink 1s step-end infinite" }}
      />
    </span>
  );
}

function FloatingParticle({ index }: { index: number }) {
  const randomX = Math.random() * 100;
  const randomDelay = Math.random() * 5;
  const randomDuration = 3 + Math.random() * 4;
  const randomSize = 2 + Math.random() * 3;

  return (
    <motion.div
      className="absolute rounded-full bg-[#3fb950]"
      style={{
        left: `${randomX}%`,
        width: randomSize,
        height: randomSize,
        opacity: 0.3 + Math.random() * 0.4,
      }}
      initial={{ y: "100vh", opacity: 0 }}
      animate={{
        y: "-10vh",
        opacity: [0, 0.6, 0.6, 0],
      }}
      transition={{
        duration: randomDuration,
        repeat: Infinity,
        delay: randomDelay,
        ease: "linear",
      }}
    />
  );
}

export default function NotFound() {
  const { language } = useSettings();
  const t = translations[language].notFound;

  return (
    <div className="relative min-h-screen bg-[#0a0a0a] flex items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(63, 185, 80, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(63, 185, 80, 0.3) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
        }}
      />

      {/* Scan line */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            "linear-gradient(transparent 50%, rgba(0, 0, 0, 0.1) 50%)",
          backgroundSize: "100% 4px",
          animation: "scanlines 0.1s linear infinite",
        }}
      />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <FloatingParticle key={i} index={i} />
        ))}
      </div>

      {/* Main content */}
      <div className="relative z-20 text-center px-4">
        {/* Terminal window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="bg-[#161b22] border border-[#30363d] rounded-xl overflow-hidden max-w-lg mx-auto shadow-2xl shadow-[#3fb950]/10"
        >
          {/* Terminal header */}
          <div className="flex items-center gap-2 px-4 py-3 bg-[#1c2128] border-b border-[#30363d]">
            <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
            <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
            <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
            <span className="ml-2 text-xs text-[#8b949e] font-mono">
              error.log
            </span>
          </div>

          {/* Terminal content */}
          <div className="p-6 md:p-8 font-mono">
            {/* Error icon */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-center justify-center gap-2 mb-6"
            >
              <Terminal className="w-5 h-5 text-[#ff5f56]" />
              <span className="text-[#ff5f56] text-sm">ERROR</span>
            </motion.div>

            {/* 404 Glitch */}
            <motion.h1
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                type: "spring",
                stiffness: 200,
                damping: 15,
                delay: 0.3,
              }}
              className="text-7xl md:text-8xl font-bold text-[#3fb950] mb-4"
            >
              <GlitchText text={t.title} />
            </motion.h1>

            {/* Subtitle */}
            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-[#8b949e] text-sm tracking-[0.3em] mb-6"
            >
              {t.subtitle}
            </motion.h2>

            {/* Error message */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 }}
              className="bg-[#0d1117] border border-[#30363d] rounded-lg p-4 mb-6 text-left"
            >
              <div className="text-[#8b949e] text-xs mb-2">
                {"// error details"}
              </div>
              <div className="text-[#ff5f56] text-sm">
                <TypewriterText text={t.message} delay={1000} />
              </div>
              <div className="text-[#3fb950] text-sm mt-2">
                <TypewriterText text={t.command} delay={2500} />
              </div>
            </motion.div>

            {/* Hint */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="text-[#8b949e] text-sm mb-8 italic"
            >
              {t.hint}
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2 }}
              className="flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link
                href="/"
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#3fb950] text-[#0a0a0a] font-semibold text-sm transition-all duration-300 hover:scale-105 hover:shadow-[0_0_20px_rgba(63,185,80,0.4)]"
              >
                <Home className="w-4 h-4 transition-transform duration-300 group-hover:scale-110" />
                {t.goHome}
              </Link>
              <button
                onClick={() => window.history.back()}
                className="group inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#30363d] text-[#8b949e] font-semibold text-sm transition-all duration-300 hover:border-[#3fb950] hover:text-[#3fb950] hover:scale-105"
              >
                <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-1" />
                {t.goBack}
              </button>
            </motion.div>
          </div>
        </motion.div>

        {/* Bottom decorative text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.5 }}
          className="mt-8 text-[#30363d] text-xs font-mono"
        >
          <span className="text-[#3fb950]">brayan@portfolio</span>
          <span className="text-[#8b949e]">:</span>
          <span className="text-[#58a6ff]">~</span>
          <span className="text-[#8b949e]">$</span>
        </motion.div>
      </div>
    </div>
  );
}
