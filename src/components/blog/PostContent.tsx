"use client";

import Link from "next/link";
import { ArrowLeft, Calendar, Clock, Tag } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import Image from "next/image";
import type { Components } from "react-markdown";
import { useSettings } from "@/contexts/SettingsContext";
import { translations } from "@/data/translations";
import type { Post } from "@/lib/blog";

const markdownComponents: Components = {
  img: ({ src, alt }) => {
    if (!src || typeof src !== "string") return null;
    return (
      <span className="block my-8 rounded-2xl overflow-hidden border border-border-theme">
        <Image
          src={src}
          alt={alt || ""}
          width={1200}
          height={675}
          className="w-full h-auto object-cover"
        />
      </span>
    );
  },
  h2: ({ children }) => (
    <h2 className="text-2xl font-bold text-text-primary mt-12 mb-4 pb-2 border-b border-border-theme">{children}</h2>
  ),
  h3: ({ children }) => (
    <h3 className="text-xl font-bold text-text-primary mt-8 mb-3">{children}</h3>
  ),
  a: ({ href, children }) => (
    <a href={href} className="text-text-primary font-medium underline underline-offset-4 decoration-white/30 hover:decoration-white transition-colors">{children}</a>
  ),
  code: ({ className, children, ...props }) => {
    const isBlock = className?.includes("language-");
    if (isBlock) {
      return (
        <div className="relative my-6 rounded-2xl overflow-hidden border border-border-theme">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-white/[0.03] border-b border-border-theme">
            <div className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
              <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
            </div>
            <span className="text-[10px] font-mono text-white/20 ml-2">{className?.replace("language-", "")}</span>
          </div>
          <pre className="p-4 bg-page-bg overflow-x-auto">
            <code className="text-sm font-mono text-white/60 leading-relaxed" {...props}>{children}</code>
          </pre>
        </div>
      );
    }
    return (
      <code className="px-1.5 py-0.5 rounded-md bg-white/[0.06] text-text-secondary text-sm font-mono" {...props}>{children}</code>
    );
  },
  blockquote: ({ children }) => (
    <div className="my-6 pl-4 border-l-2 border-white/20">
      <div className="text-text-secondary italic">{children}</div>
    </div>
  ),
  ul: ({ children }) => (
    <ul className="my-4 space-y-2 text-text-secondary">{children}</ul>
  ),
  ol: ({ children }) => (
    <ol className="my-4 space-y-2 text-text-secondary list-decimal list-inside">{children}</ol>
  ),
  li: ({ children }) => (
    <li className="flex items-start gap-2">
      <span className="text-text-muted mt-1.5">•</span>
      <span>{children}</span>
    </li>
  ),
  p: ({ children }) => (
    <p className="text-text-secondary leading-[1.8] mb-4">{children}</p>
  ),
  strong: ({ children }) => (
    <strong className="text-text-primary font-semibold">{children}</strong>
  ),
  hr: () => (
    <div className="my-10 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
  ),
  table: ({ children }) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-border-theme">
      <table className="w-full text-sm">{children}</table>
    </div>
  ),
  thead: ({ children }) => (
    <thead className="bg-white/[0.03] border-b border-border-theme">{children}</thead>
  ),
  th: ({ children }) => (
    <th className="px-4 py-2.5 text-left text-xs font-bold text-text-primary uppercase tracking-wider">{children}</th>
  ),
  td: ({ children }) => (
    <td className="px-4 py-2.5 text-text-secondary border-t border-border-theme">{children}</td>
  ),
};

export function PostContent({ post }: { post: Post }) {
  const { language } = useSettings();
  const t = translations[language];

  return (
    <main className="min-h-screen bg-page-bg pt-24 pb-16">
      <article className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Back link */}
        <Link
          href="/blog"
          className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full text-sm font-semibold text-text-primary bg-white/[0.04] border border-border-theme hover:bg-white hover:text-gray-900 hover:scale-105 hover:shadow-[0_0_25px_rgba(255,255,255,0.15)] transition-all duration-300 mb-12 w-fit"
        >
          <ArrowLeft size={15} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
          {t.common.backToBlog}
        </Link>

        {/* Header */}
        <header className="mb-12">
          {/* Tags */}
          <div className="flex flex-wrap gap-2 mb-5">
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center gap-1 px-3 py-1 text-[11px] font-mono rounded-full bg-white/[0.04] text-text-muted border border-border-theme"
              >
                <Tag size={10} />
                {tag}
              </span>
            ))}
          </div>

          {/* Title */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-6 leading-tight">
            {post.title}
          </h1>

          {/* Meta */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-text-muted">
            <span className="flex items-center gap-1.5">
              <Calendar size={13} />
              {post.date}
            </span>
            <span className="text-text-faint">|</span>
            <span className="flex items-center gap-1.5">
              <Clock size={13} />
              {post.readTime}
            </span>
          </div>
        </header>

        {/* Divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-white/10 to-transparent mb-12" />

        {/* Content */}
        <div className="prose prose-invert max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]} components={markdownComponents}>
            {post.content}
          </ReactMarkdown>
        </div>

        {/* Bottom nav */}
        <div className="mt-16 pt-8 border-t border-border-theme">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm bg-white text-gray-900 hover:scale-105 hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all duration-300"
          >
            <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-0.5" />
            {t.common.backToBlog}
          </Link>
        </div>
      </article>
    </main>
  );
}
