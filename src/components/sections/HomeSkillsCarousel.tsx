"use client";

import { useMemo } from "react";
import { motion } from "motion/react";
import { skills } from "@/data/skills";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";
import {
  SiHtml5, SiCss, SiJavascript, SiReact, SiNextdotjs, SiTailwindcss,
  SiPython, SiJouav, SiPhp, SiNodedotjs, SiLaravel,
  SiDart, SiFlutter, SiMysql, SiSqlite, SiGit, SiGithub, SiOpenai, SiGooglegemini,
} from "react-icons/si";
import type { IconType } from "react-icons";

const iconMap: Record<string, IconType> = {
  SiHtml5, SiCss, SiJavascript, SiReact, SiNextdotjs, SiTailwindcss,
  SiPython, SiJouav, SiPhp, SiNodedotjs, SiLaravel,
  SiDart, SiFlutter, SiMysql, SiSqlite, SiGit, SiGithub, SiOpenai, SiGooglegemini,
};

const brandColors: Record<string, string> = {
  SiHtml5: "#E34F26",
  SiCss: "#1572B6",
  SiJavascript: "#F7DF1E",
  SiReact: "#61DAFB",
  SiNextdotjs: "#000000",
  SiTailwindcss: "#06B6D4",
  SiPython: "#3776AB",
  SiJouav: "#007396",
  SiPhp: "#777BB4",
  SiNodedotjs: "#339933",
  SiLaravel: "#FF2D20",
  SiDart: "#0175C2",
  SiFlutter: "#02569B",
  SiMysql: "#4479A1",
  SiSqlite: "#003B57",
  SiGit: "#F05032",
  SiGithub: "#FFFFFF",
  SiOpenai: "#74AA9C",
  SiGooglegemini: "#8E75B2",
};

const rows = [
  skills.filter((s) => s.category === "Frontend" || s.category === "Mobile"),
  skills.filter((s) => s.category === "Backend" || s.category === "Base de Datos"),
  skills.filter((s) => s.category === "Herramientas" || s.category === "IA"),
];

function SkillRow({ items, reverse }: { items: typeof skills; reverse?: boolean }) {
  const doubled = useMemo(() => [...items, ...items, ...items], [items]);
  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
      <motion.div
        className="flex gap-3 py-2 w-max"
        animate={{ x: reverse ? ["0%", "-33.333%"] : ["-33.333%", "0%"] }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      >
        {doubled.map((skill, i) => {
          const Icon = iconMap[skill.icon];
          const brand = brandColors[skill.icon] || "#8b949e";
          return (
            <div
              key={`${skill.name}-${i}`}
              className="flex items-center gap-2.5 px-4 py-2 rounded-xl border border-border-theme bg-surface-0 hover:bg-surface-1 transition-colors group"
              style={{
                borderColor: brand === "#000000" ? undefined : `${brand}25`,
              }}
            >
              {Icon && <Icon size={16} className="transition-colors duration-300" style={{ color: brand }} />}
              <span className="text-sm text-text-secondary whitespace-nowrap transition-colors duration-300 group-hover:text-text-primary">{skill.name}</span>
            </div>
          );
        })}
      </motion.div>
    </div>
  );
}

export function HomeSkillsCarousel() {
  const { language } = useSettings();
  const t = translations[language];

  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 mb-10">
        <p className="text-text-secondary text-xs font-mono mb-2 text-center">{t.home.skills.comment}</p>
        <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-text-primary text-center">
          {t.home.skills.title}
        </h2>
      </div>
      <div className="space-y-2">
        {rows.map((row, i) => (
          <SkillRow key={i} items={row} reverse={i % 2 === 1} />
        ))}
      </div>
    </section>
  );
}
