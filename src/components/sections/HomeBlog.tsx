"use client";

import { motion } from "motion/react";
import Link from "next/link";
import type { PostMeta } from "@/lib/blog";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";

const codeLines = [
  { textKey: "latestArticles" as const, color: "#8b949e", delay: 0 },
  { text: "", color: "", delay: 0.5 },
  { text: "import { Developer } from 'brayan-chaux'", color: "#ff7b72", delay: 1 },
  { text: "", color: "", delay: 1.5 },
  { text: "const posts = await Developer.getLatestPosts()", color: "#d2a8ff", delay: 2 },
  { text: "", color: "", delay: 2.5 },
  { text: "posts.map(post => console.log(`", color: "#79c0ff", delay: 3 },
];

export function HomeBlog({ posts }: { posts: PostMeta[] }) {
  const { language } = useSettings();
  const t = translations[language];

  return (
    <section className="py-24">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <p className="text-text-secondary text-xs font-mono mb-2">{t.home.blog.comment}</p>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-text-primary">
            {t.home.blog.title}
          </h2>
        </div>

        {/* Code window */}
        <div className="rounded-2xl border border-border-theme bg-surface-0 overflow-hidden">
          {/* Title bar */}
          <div className="flex items-center gap-1.5 px-4 py-3 bg-surface-1 border-b border-border-theme">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-[#f85149]" />
              <div className="w-3 h-3 rounded-full bg-[#d29922]" />
              <div className="w-3 h-3 rounded-full bg-[#3fb950]" />
            </div>
            <span className="text-[11px] text-text-secondary font-mono ml-3">blog.tsx</span>
            <span className="text-[11px] text-text-secondary font-mono ml-auto">~/portafolio</span>
          </div>

          {/* Code body */}
          <div className="p-5 sm:p-6 font-mono text-sm leading-loose">
            {codeLines.map((line, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: line.delay, duration: 0.4 }}
                className="flex"
              >
                <span className="text-text-faint w-8 sm:w-10 flex-shrink-0 text-xs select-none">{i + 1}</span>
                {line.color ? (
                  <span style={{ color: line.color }}>{line.text || t.home.blog.latestArticles}</span>
                ) : (
                  <span className="text-text-faint">{line.text}</span>
                )}
              </motion.div>
            ))}

            {/* Blog posts as console output */}
            <div className="mt-2 space-y-2 pl-8 sm:pl-10">
              {posts.map((post, i) => (
                <motion.div
                  key={post.slug}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 3.5 + i * 0.2, duration: 0.4 }}
                >
                  <Link
                    href={`/blog/${post.slug}`}
                    className="flex items-start gap-3 p-3 rounded-xl border border-border-theme bg-surface-0 hover:bg-surface-1 transition-colors group"
                  >
                    <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ backgroundColor: post.color }} />
                    <div className="min-w-0">
                      <p className="text-text-primary text-xs sm:text-sm font-medium truncate">
                        <span className="text-[#79c0ff]">console.log</span>
                        <span className="text-text-primary">(</span>
                        <span className="text-[#a5d6ff]">&quot;{post.title}&quot;</span>
                        <span className="text-text-primary">)</span>
                      </p>
                      <div className="flex items-center gap-2 mt-1 text-[10px] text-text-secondary font-mono">
                        <span>{post.date}</span>
                        <span>•</span>
                        <span>{post.readTime}</span>
                      </div>
                    </div>
                    <span className="text-text-secondary text-xs ml-auto opacity-0 group-hover:opacity-100 transition-opacity">→</span>
                  </Link>
                </motion.div>
              ))}
            </div>

            {/* Cursor line */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 5, duration: 0.5 }}
              className="flex items-center gap-2 mt-4 pl-8 sm:pl-10"
            >
              <span className="text-text-secondary text-xs">$</span>
              <span className="text-text-primary text-xs">cat todos.txt</span>
              <motion.span
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
                className="w-2 h-4 bg-[#3fb950] inline-block"
              />
            </motion.div>

            {/* Output */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 5.5, duration: 0.5 }}
              className="pl-8 sm:pl-10 mt-1"
            >
              <span className="text-text-secondary text-xs">{t.home.blog.newArticle}</span>
              <Link href="/blog" className="text-[#3fb950] text-xs ml-2 hover:underline">/blog</Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
