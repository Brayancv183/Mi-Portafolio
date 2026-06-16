"use client";

import { motion } from "motion/react";
import { useState, useMemo } from "react";
import { KineticText } from "@/components/KineticText";
import { Code, Brain, Globe, MessageCircle, Lightbulb, Users, Database, Wrench, Layout } from "lucide-react";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";

type Tech = {
  name: string;
  description: string;
  color: string;
  svg: React.ReactNode;
};

function TechItem({ tech }: { tech: Tech }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className="relative flex items-center gap-2.5 p-2 rounded-lg hover:bg-surface-1/80 transition-colors cursor-pointer group"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-300"
        style={{
          backgroundColor: `${tech.color}12`,
          boxShadow: hovered ? `0 0 12px ${tech.color}20` : undefined,
        }}
      >
        <div className="transition-transform duration-300 group-hover:scale-110">
          {tech.svg}
        </div>
      </div>
      <span className="text-xs text-text-secondary group-hover:text-[#c9d1d9] transition-colors font-medium truncate">
        {tech.name}
      </span>

      {hovered && (
        <motion.div
          initial={{ opacity: 0, y: 6, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          className="absolute z-50 left-0 sm:left-full top-full sm:top-1/2 mt-2 sm:mt-0 sm:-translate-y-1/2 sm:ml-3 w-52 sm:w-52 pointer-events-none"
        >
          <div className="rounded-lg bg-surface-1 border border-border-theme p-2.5 shadow-2xl">
            <div className="flex items-center gap-1.5 mb-1">
              <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: tech.color }} />
              <span className="text-text-primary text-[11px] font-bold">{tech.name}</span>
            </div>
            <p className="text-text-secondary text-[10px] leading-relaxed">{tech.description}</p>
          </div>
          <div className="hidden sm:block w-1.5 h-1.5 bg-surface-1 border-b border-r border-border-theme absolute left-0 top-1/2 -translate-y-1/2 -translate-x-0.5 rotate-45" />
        </motion.div>
      )}
    </div>
  );
}

export function Skills() {
  const { language } = useSettings();
  const t = translations[language];
  const ts = t.skills;

  const categories = useMemo(() => [
    {
      title: ts.languages,
      icon: Code,
      color: "#F7DF1E",
      cols: 2,
      techs: [
        { name: "JavaScript", description: ts.jsDesc, color: "#F7DF1E", svg: <svg width="26" height="26" viewBox="0 0 24 24" fill="#F7DF1E"><rect x="2" y="2" width="20" height="20" rx="2"/><text x="12" y="17" textAnchor="middle" fill="#000" fontSize="10" fontWeight="bold">JS</text></svg> },
        { name: "TypeScript", description: ts.tsDesc, color: "#3178C6", svg: <svg width="26" height="26" viewBox="0 0 24 24" fill="#3178C6"><rect x="2" y="2" width="20" height="20" rx="2"/><text x="12" y="17" textAnchor="middle" fill="white" fontSize="10" fontWeight="bold">TS</text></svg> },
        { name: "Python", description: ts.pythonDesc, color: "#3776AB", svg: <svg width="26" height="26" viewBox="0 0 24 24"><path d="M11.5 2C7.4 2 7 4 7 6v2h5v1H5.5C3 9 1.5 10.8 1.5 13s1.5 4 4 4h2v-3c0-2 1.3-3.5 3.5-3.5h6c1.5 0 2.5-1 2.5-2.5V6c0-2-2-4-4.5-4zm-2 2a1 1 0 110 2 1 1 0 010-2z" fill="#3776AB"/><path d="M12.5 22c4.1 0 4.5-2 4.5-4v-2h-5v-1c4.5 0 6 1.5 6 4s-1.5 4-4 4h-2v3c0 2-1.3 3.5-3.5 3.5h-6c-1.5 0-2.5-1-2.5-2.5v-3c0 2 2 4 4.5 4zm2-2a1 1 0 110-2 1 1 0 010 2z" fill="#FFD43B"/></svg> },
        { name: "PHP", description: ts.phpDesc, color: "#777BB4", svg: <svg width="26" height="26" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="3" fill="#777BB4"/><text x="12" y="16" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold" fontFamily="monospace">php</text></svg> },
        { name: "Dart", description: ts.dartDesc, color: "#0175C2", svg: <svg width="26" height="26" viewBox="0 0 24 24"><path d="M5.2 4h13.6L12 20 5.2 4z" fill="#0175C2"/><path d="M12 4h6.8L12 20V4z" fill="#0175C2" opacity="0.6"/></svg> },
      ],
    },
    {
      title: ts.frontend,
      icon: Layout,
      color: "#61DAFB",
      cols: 1,
      techs: [
        { name: "React", description: ts.reactDesc, color: "#61DAFB", svg: <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#61DAFB" strokeWidth="1.2"><circle cx="12" cy="12" r="2.5" fill="#61DAFB"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse rx="10" ry="4" cy="12" cx="12" transform="rotate(60 12 12)"/><ellipse rx="10" ry="4" cy="12" cx="12" transform="rotate(120 12 12)"/></svg> },
        { name: "Next.js", description: ts.nextjsDesc, color: "#ffffff", svg: <svg width="26" height="26" viewBox="0 0 24 24" fill="white"><circle cx="12" cy="12" r="10" fill="none" stroke="white" strokeWidth="1.2"/><path d="M9 16V9l6 3.5z" fill="white"/></svg> },
        { name: "Tailwind", description: ts.tailwindDesc, color: "#38BDF8", svg: <svg width="26" height="26" viewBox="0 0 24 24"><path d="M12 6c-2.5 0-4 1.2-4.8 3.6.9-1.2 2-1.7 3.2-1.4.7.2 1.2.7 1.8 1.3.9.9 2 2 4.3 2 2.5 0 4-1.2 4.8-3.6-.9 1.2-2 1.7-3.2 1.4-.7-.2-1.2-.7-1.8-1.3C14 7 12.9 6 12 6zM7.2 12c-2.5 0-4 1.2-4.8 3.6.9-1.2 2-1.7 3.2-1.4.7.2 1.2.7 1.8 1.3.9.9 2 2 4.3 2 2.5 0 4-1.2 4.8-3.6-.9 1.2-2 1.7-3.2 1.4-.7-.2-1.2-.7-1.8-1.3C9.2 13 8.1 12 7.2 12z" fill="#38BDF8"/></svg> },
        { name: "Flutter", description: ts.flutterDesc, color: "#02569B", svg: <svg width="26" height="26" viewBox="0 0 24 24"><path d="M14.3 1L6 8.4l3.7 3.7L21 1l-6.7 0zm0 8.4L7.8 15l3.7 3.7 6.5-6.5-3.8-3.8z" fill="#02569B"/></svg> },
      ],
    },
    {
      title: ts.backend,
      icon: Code,
      color: "#339933",
      cols: 1,
      techs: [
        { name: "Node.js", description: ts.nodeDesc, color: "#339933", svg: <svg width="26" height="26" viewBox="0 0 24 24"><path d="M12 1.5l10 5.75v7.5L12 20.5 2 14.75V7.25z" fill="#339933"/><text x="12" y="14" textAnchor="middle" fill="white" fontSize="5" fontWeight="bold">Node</text></svg> },
        { name: "Laravel", description: ts.laravelDesc, color: "#FF2D20", svg: <svg width="26" height="26" viewBox="0 0 24 24"><path d="M12 2L2 12l10 10 10-10z" fill="none" stroke="#FF2D20" strokeWidth="1.5"/><path d="M12 5.5L5.5 12 12 18.5 18.5 12z" fill="#FF2D20"/></svg> },
        { name: "Express", description: ts.expressDesc, color: "#ffffff", svg: <svg width="26" height="26" viewBox="0 0 24 24"><rect width="24" height="24" rx="4" fill="#111"/><text x="12" y="16" textAnchor="middle" fill="white" fontSize="8" fontWeight="bold" fontFamily="monospace">Ex</text></svg> },
      ],
    },
    {
      title: ts.databases,
      icon: Database,
      color: "#4479A1",
      cols: 1,
      techs: [
        { name: "MySQL", description: ts.mysqlDesc, color: "#4479A1", svg: <svg width="26" height="26" viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="8" ry="3" fill="#4479A1"/><path d="M4 6v5c0 2 3.6 3 8 3s8-1 8-3V6" fill="none" stroke="#4479A1" strokeWidth="1.2"/><path d="M4 11v5c0 2 3.6 3 8 3s8-1 8-3v-5" fill="none" stroke="#4479A1" strokeWidth="1.2"/></svg> },
        { name: "PostgreSQL", description: ts.postgresDesc, color: "#4169E1", svg: <svg width="26" height="26" viewBox="0 0 24 24"><ellipse cx="12" cy="6" rx="8" ry="3" fill="#4169E1"/><path d="M4 6v5c0 2 3.6 3 8 3s8-1 8-3V6" fill="none" stroke="#4169E1" strokeWidth="1.2"/><path d="M4 11v5c0 2 3.6 3 8 3s8-1 8-3v-5" fill="none" stroke="#4169E1" strokeWidth="1.2"/></svg> },
        { name: "MongoDB", description: ts.mongoDesc, color: "#47A248", svg: <svg width="26" height="26" viewBox="0 0 24 24"><path d="M12 2C8 2 6 5 6 8c0 5 2 8 6 14 4-6 6-9 6-14 0-3-2-6-6-6z" fill="#47A248"/></svg> },
        { name: "Firebase", description: ts.firebaseDesc, color: "#FFCA28", svg: <svg width="26" height="26" viewBox="0 0 24 24"><path d="M4 3l8 14L4 21V3z" fill="#FFCA28"/><path d="M12 3l8 14-8 6V3z" fill="#FF9100"/></svg> },
      ],
    },
    {
      title: ts.tools,
      icon: Wrench,
      color: "#F05032",
      cols: 1,
      techs: [
        { name: "Git", description: ts.gitDesc, color: "#F05032", svg: <svg width="26" height="26" viewBox="0 0 24 24"><circle cx="12" cy="12" r="3" fill="#F05032"/><path d="M12 5v4M12 15v4M5 12h4M15 12h4" stroke="#F05032" strokeWidth="1.5"/></svg> },
        { name: "GitHub", description: ts.githubDesc, color: "#ffffff", svg: <svg width="26" height="26" viewBox="0 0 24 24" fill="white"><path d="M12 0C5.4 0 0 5.4 0 12c0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2.9-.3 2-.4 3-.4s2.1.1 3 .4c2.3-1.5 3.3-1.2 3.3-1.2.7 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6C20.6 21.8 24 17.3 24 12 24 5.4 18.6 0 12 0z"/></svg> },
        { name: "VS Code", description: ts.vscodeDesc, color: "#007ACC", svg: <svg width="26" height="26" viewBox="0 0 24 24"><path d="M17 2L7 12l10 10V2z" fill="#007ACC"/><path d="M7 12l-5 4V8l5 4z" fill="#1F9CF0"/></svg> },
        { name: "Figma", description: ts.figmaDesc, color: "#F24E1E", svg: <svg width="26" height="26" viewBox="0 0 24 24"><path d="M6 24c1.7 0 3-1.3 3-3v-3H6c-1.7 0-3 1.3-3 3s1.3 3 3 3z" fill="#F24E1E"/><path d="M3 12c0-1.7 1.3-3 3-3h3v6H6c-1.7 0-3-1.3-3-3z" fill="#FF7262"/><path d="M3 6c0-1.7 1.3-3 3-3h3v6H6C4.3 9 3 7.7 3 6z" fill="#F24E1E"/><path d="M9 3h3c1.7 0 3 1.3 3 3s-1.3 3-3 3H9V3z" fill="#0ACF83"/><path d="M15 9c1.7 0 3-1.3 3-3V0h-3c-1.7 0-3 1.3-3 3s1.3 3 3 3v3z" fill="#A259FF"/></svg> },
        { name: "Vercel", description: ts.vercelDesc, color: "#ffffff", svg: <svg width="26" height="26" viewBox="0 0 24 24" fill="white"><path d="M12 3L2 21h20L12 3z"/></svg> },
      ],
    },
  ], [ts]);

  const languages = [
    { name: "Español", level: ts.native, flag: "🇨🇴", width: "100%" },
    { name: "Inglés", level: ts.intermediateHigh, flag: "🇬🇧", width: "75%" },
  ];

  const softSkills = [
    { icon: MessageCircle, name: ts.communication, description: ts.communicationDesc },
    { icon: Users, name: ts.teamwork, description: ts.teamworkDesc },
    { icon: Lightbulb, name: ts.problemSolving, description: ts.problemSolvingDesc },
    { icon: Brain, name: ts.continuousLearning, description: ts.continuousLearningDesc },
  ];

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Orbit bg */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <svg width="600" height="600" viewBox="0 0 600 600" className="opacity-10" aria-hidden="true">
          <circle cx="300" cy="300" r="120" fill="none" stroke="#3fb950" strokeWidth="0.5" strokeDasharray="4 4">
            <animateTransform attributeName="transform" type="rotate" from="0 300 300" to="360 300 300" dur="40s" repeatCount="indefinite" />
          </circle>
          <circle cx="300" cy="300" r="200" fill="none" stroke="#79c0ff" strokeWidth="0.5" strokeDasharray="4 4">
            <animateTransform attributeName="transform" type="rotate" from="360 300 300" to="0 300 300" dur="60s" repeatCount="indefinite" />
          </circle>
          <circle cx="300" cy="300" r="280" fill="none" stroke="#d2a8ff" strokeWidth="0.5" strokeDasharray="4 4">
            <animateTransform attributeName="transform" type="rotate" from="0 300 300" to="360 300 300" dur="80s" repeatCount="indefinite" />
          </circle>
        </svg>
      </div>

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
            <KineticText text={t.sections.skills} whileInView />
          </h1>
          <p className="text-text-secondary text-sm max-w-md mx-auto">
            {t.common.hoverForDetails}
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-4 gap-3 auto-rows-min mb-16">
          {/* Lenguajes — spans 2 cols */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="sm:col-span-2 rounded-2xl border border-border-theme bg-surface-0 p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ backgroundColor: `${categories[0].color}15` }}>
                <Code size={12} style={{ color: categories[0].color }} />
              </div>
              <h3 className="text-xs font-bold text-text-primary">{categories[0].title}</h3>
            </div>
            <div className="space-y-0.5">
              {categories[0].techs.map((tech) => (
                <TechItem key={tech.name} tech={tech} />
              ))}
            </div>
          </motion.div>

          {/* Frontend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="rounded-2xl border border-border-theme bg-surface-0 p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ backgroundColor: `${categories[1].color}15` }}>
                <Layout size={12} style={{ color: categories[1].color }} />
              </div>
              <h3 className="text-xs font-bold text-text-primary">{categories[1].title}</h3>
            </div>
            <div className="space-y-0.5">
              {categories[1].techs.map((tech) => (
                <TechItem key={tech.name} tech={tech} />
              ))}
            </div>
          </motion.div>

          {/* Backend */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="rounded-2xl border border-border-theme bg-surface-0 p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ backgroundColor: `${categories[2].color}15` }}>
                <Code size={12} style={{ color: categories[2].color }} />
              </div>
              <h3 className="text-xs font-bold text-text-primary">{categories[2].title}</h3>
            </div>
            <div className="space-y-0.5">
              {categories[2].techs.map((tech) => (
                <TechItem key={tech.name} tech={tech} />
              ))}
            </div>
          </motion.div>

          {/* Bases de Datos — spans 2 cols */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="sm:col-span-2 rounded-2xl border border-border-theme bg-surface-0 p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ backgroundColor: `${categories[3].color}15` }}>
                <Database size={12} style={{ color: categories[3].color }} />
              </div>
              <h3 className="text-xs font-bold text-text-primary">{categories[3].title}</h3>
            </div>
            <div className="grid grid-cols-2 gap-0.5">
              {categories[3].techs.map((tech) => (
                <TechItem key={tech.name} tech={tech} />
              ))}
            </div>
          </motion.div>

          {/* Herramientas — spans 2 cols */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="sm:col-span-2 rounded-2xl border border-border-theme bg-surface-0 p-4"
          >
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-md flex items-center justify-center" style={{ backgroundColor: `${categories[4].color}15` }}>
                <Wrench size={12} style={{ color: categories[4].color }} />
              </div>
              <h3 className="text-xs font-bold text-text-primary">{categories[4].title}</h3>
            </div>
            <div className="grid grid-cols-2 gap-0.5">
              {categories[4].techs.map((tech) => (
                <TechItem key={tech.name} tech={tech} />
              ))}
            </div>
          </motion.div>
        </div>

        {/* Languages */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-[#79c0ff]/10 flex items-center justify-center">
              <Globe size={16} className="text-[#79c0ff]" />
            </div>
            <h3 className="text-lg font-bold text-text-primary">{t.sections.languages}</h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {languages.map((lang, index) => (
              <motion.div
                key={lang.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-5 rounded-xl border border-border-theme bg-surface-0 hover:border-[#79c0ff]/30 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-2xl">{lang.flag}</span>
                  <div>
                    <h4 className="text-text-primary font-medium">{lang.name}</h4>
                    <p className="text-text-secondary text-xs">{lang.level}</p>
                  </div>
                </div>
                <div className="h-2 bg-surface-1 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: lang.width }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="h-full rounded-full bg-gradient-to-r from-[#79c0ff] to-[#388bfd]"
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Soft Skills */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-[#d2a8ff]/10 flex items-center justify-center">
              <Brain size={16} className="text-[#d2a8ff]" />
            </div>
            <h3 className="text-lg font-bold text-text-primary">{t.sections.softSkills}</h3>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {softSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-5 rounded-xl border border-border-theme bg-surface-0 hover:border-[#d2a8ff]/30 transition-all duration-300 text-center group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#d2a8ff]/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-[#d2a8ff]/20 transition-colors">
                  <skill.icon size={20} className="text-[#d2a8ff]" />
                </div>
                <h4 className="text-text-primary font-medium text-sm mb-1">{skill.name}</h4>
                <p className="text-text-secondary text-xs">{skill.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
