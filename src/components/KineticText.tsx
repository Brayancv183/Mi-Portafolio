"use client";

import { motion } from "motion/react";

interface KineticTextProps {
  text: string;
  className?: string;
  whileInView?: boolean;
}

export function KineticText({ text, className = "", whileInView = false }: KineticTextProps) {
  const letters = text.split("");

  const container = {
    hidden: { opacity: 0 },
    visible: (i: number) => ({
      opacity: 1,
      transition: { staggerChildren: 0.05, delayChildren: i * 0.05 },
    }),
  };

  const child = {
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 200,
      },
    },
    hidden: {
      opacity: 0,
      y: 50,
      transition: {
        type: "spring" as const,
        damping: 12,
        stiffness: 200,
      },
    },
  };

  return (
    <motion.div
      className={`overflow-hidden ${className}`}
      variants={container}
      initial="hidden"
      {...(whileInView
        ? { whileInView: "visible", viewport: { once: true } }
        : { animate: "visible" })}
      custom={0}
    >
      <div className="flex justify-center">
        {letters.map((letter, index) => (
          <motion.span
            key={index}
            variants={child}
            className="inline-block"
            style={{ originY: 1 }}
          >
            {letter === " " ? "\u00A0" : letter}
          </motion.span>
        ))}
      </div>
    </motion.div>
  );
}
