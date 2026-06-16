"use client";

import { motion } from "motion/react";
import Link from "next/link";
import { KineticText } from "@/components/KineticText";
import { Calendar, Clock, ArrowRight, BookOpen } from "lucide-react";
import type { PostMeta } from "@/lib/blog";
import { SiReact, SiLaravel, SiNextdotjs, SiTailwindcss, SiFlutter, SiDart, SiFramer, SiLeaflet, SiOpenai, SiMysql, SiVite } from "react-icons/si";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";

type Translation = typeof translations["es"] | typeof translations["en"];

type TechIconMap = Record<string, { icon: React.ComponentType<{ size?: number; className?: string; style?: React.CSSProperties }>; label: string; brand: string }>;

const techIconMap: TechIconMap = {
  React: { icon: SiReact, label: "React", brand: "#61DAFB" },
  Vite: { icon: SiVite, label: "Vite", brand: "#646CFF" },
  Laravel: { icon: SiLaravel, label: "Laravel", brand: "#FF2D20" },
  "Groq API": { icon: SiOpenai, label: "Groq API", brand: "#74AA9C" },
  Leaflet: { icon: SiLeaflet, label: "Leaflet", brand: "#199900" },
  MySQL: { icon: SiMysql, label: "MySQL", brand: "#4479A1" },
  "Next.js": { icon: SiNextdotjs, label: "Next.js", brand: "#ffffff" },
  Tailwind: { icon: SiTailwindcss, label: "Tailwind", brand: "#06B6D4" },
  Flutter: { icon: SiFlutter, label: "Flutter", brand: "#02569B" },
  Dart: { icon: SiDart, label: "Dart", brand: "#0175C2" },
  "Framer Motion": { icon: SiFramer, label: "Framer", brand: "#0055FF" },
};

const postTechMap: Record<string, string[]> = {
  "al-son-del-huila": ["React", "Laravel", "Groq API", "Leaflet", "MySQL", "Vite"],
  "stack-2025": ["Next.js", "Tailwind"],
  "flutter-primer-mes": ["Flutter", "Dart"],
  "terminal-interactiva": ["React", "Framer Motion"],
};

function TechIconsRow({ techs, max = 5 }: { techs: string[]; max?: number }) {
  const visible = techs.slice(0, max);

  return (
    <div className="flex items-center gap-1.5">
      {visible.map((tech) => {
        const entry = techIconMap[tech];
        if (!entry) return null;
        const Icon = entry.icon;
        return (
          <div
            key={tech}
            className="group/icon relative"
          >
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-300 hover:scale-110"
              style={{
                backgroundColor: `${entry.brand}10`,
                border: `1px solid ${entry.brand}20`,
              }}
            >
              <Icon size={14} style={{ color: entry.brand }} />
            </div>
          </div>
        );
      })}
      {techs.length > max && (
        <span className="text-[10px] text-text-primary/30 font-mono">+{techs.length - max}</span>
      )}
    </div>
  );
}

function FeaturedCard({ post, t, language }: { post: PostMeta; t: Translation; language: "es" | "en" }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative group mb-8"
    >
      {/* Animated gradient border */}
      <div className="absolute -inset-[1px] rounded-3xl opacity-60 group-hover:opacity-100 transition-opacity duration-700"
        style={{ background: post.gradient }} />

      <Link href={`/blog/${post.slug}`} className="block">
        <div className="relative rounded-3xl bg-page-bg p-[1px] overflow-hidden">
          <div className="relative bg-page-bg rounded-3xl overflow-hidden">
            {/* Top gradient accent */}
            <div className="h-1.5 w-full" style={{ background: post.gradient }} />

            <div className="p-8 sm:p-10">
              <div className="flex flex-col lg:flex-row lg:items-start gap-8">
                {/* Left: Large tech icon */}
                <div className="flex-shrink-0">
                  <div className="relative">
                    <div
                      className="w-24 h-24 sm:w-28 sm:h-28 rounded-3xl flex items-center justify-center transition-all duration-500 group-hover:scale-105"
                      style={{
                        background: `linear-gradient(135deg, ${post.color}15, ${post.color}05)`,
                        border: `1px solid ${post.color}30`,
                      }}
                    >
                      <SiReact size={40} style={{ color: post.color }} className="transition-transform duration-500 group-hover:rotate-12" />
                    </div>
                    {/* Pulse ring */}
                    <div className="absolute inset-0 rounded-3xl animate-ping opacity-20" style={{ border: `1px solid ${post.color}` }} />
                  </div>
                </div>

                {/* Right: Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span
                      className="inline-flex items-center gap-1.5 px-3 py-1 text-[11px] font-bold rounded-full uppercase tracking-wider"
                      style={{
                        backgroundColor: `${post.color}15`,
                        color: post.color,
                        border: `1px solid ${post.color}30`,
                      }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ backgroundColor: post.color }} />
                      {t.blog.featured}
                    </span>
                    <span className="text-text-primary/10">|</span>
                    <div className="flex items-center gap-3 text-[11px] text-text-primary/40 font-mono">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={11} />
                        {post.date}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock size={11} />
                        {post.readTime}
                      </span>
                    </div>
                  </div>

                  <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-text-primary mb-4 leading-tight group-hover:text-text-primary/90 transition-colors">
                    {post.title}
                  </h2>

                  <p className="text-text-primary/40 text-base leading-relaxed mb-6 max-w-2xl">
                    {post.excerpt}
                  </p>

                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 text-[10px] font-mono rounded-lg bg-text-primary/[0.04] text-text-primary/35 border border-text-primary/[0.06]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <span className="inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm bg-white text-gray-900 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-300">
                      {t.common.readArticle}
                      <ArrowRight size={14} />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function BlogCard({ post, index, t }: { post: PostMeta; index: number; t: Translation }) {
  const techs = postTechMap[post.slug] || post.tags;

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative group"
    >
      <Link href={`/blog/${post.slug}`} className="block h-full">
        <div className="relative h-full rounded-2xl border border-card-border bg-card-bg backdrop-blur-sm overflow-hidden transition-all duration-500 hover:border-card-border hover:bg-card-bg">
          {/* Gradient top line */}
          <div className="h-1 w-full" style={{ background: post.gradient }} />

          <div className="p-6 flex flex-col h-full">
            {/* Date & read time */}
            <div className="flex items-center gap-3 mb-4 text-[11px] text-text-primary/30 font-mono">
              <span className="flex items-center gap-1.5">
                <Calendar size={11} />
                {post.date}
              </span>
              <span className="text-text-primary/10">/</span>
              <span className="flex items-center gap-1.5">
                <Clock size={11} />
                {post.readTime}
              </span>
            </div>

            {/* Title */}
            <h3 className="text-lg font-bold text-text-primary mb-3 leading-snug group-hover:text-text-primary/90 transition-colors">
              {post.title}
            </h3>

            {/* Excerpt */}
            <p className="text-sm text-text-primary/35 leading-relaxed mb-5 flex-1 line-clamp-3">
              {post.excerpt}
            </p>

            {/* Tech icons */}
            <div className="mb-5">
              <TechIconsRow techs={techs} />
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {post.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="px-2 py-0.5 text-[10px] font-mono rounded-md bg-text-primary/[0.04] text-text-primary/30 border border-text-primary/[0.06]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Read more */}
            <div className="flex items-center gap-2 text-sm font-medium text-text-primary/50 group-hover:text-text-primary transition-colors mt-auto">
              <BookOpen size={14} />
              <span>{t.common.readArticle}</span>
              <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

type Props = {
  posts: PostMeta[];
  featured: PostMeta | null;
};

export function Blog({ posts, featured }: Props) {
  const regularPosts = posts.filter((p) => !p.featured);
  const { language } = useSettings() as { language: "es" | "en" };
  const t = translations[language];

  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-1.5 h-1.5 rounded-full bg-text-primary/40" />
            <span className="text-[11px] font-mono uppercase tracking-widest text-text-primary/30">
              {t.sections.blog}
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-text-primary mb-4">
            <KineticText text={t.sections.blog} whileInView />
          </h1>
          <p className="text-text-primary/30 text-base max-w-lg">
            {t.blog.subtitle}
          </p>
        </motion.div>

        {/* Featured post */}
        {featured && <FeaturedCard post={featured} t={t} language={language} />}

        {/* Regular posts grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {regularPosts.map((post, index) => (
            <BlogCard key={post.slug} post={post} index={index} t={t} />
          ))}
        </div>

        {/* More articles badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-card-border bg-card-bg">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-text-primary/40 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-text-primary/40" />
            </span>
            <span className="text-sm text-text-primary/30">
              {t.common.moreSoon}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
