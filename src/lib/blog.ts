import fs from "fs";
import path from "path";
import matter from "gray-matter";

const CONTENT_DIR = path.join(process.cwd(), "content", "blog");

export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  tags: string[];
  gradient: string;
  color: string;
  excerpt: string;
  featured: boolean;
};

export type Post = PostMeta & {
  content: string;
};

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(CONTENT_DIR)) return [];

  const files = fs.readdirSync(CONTENT_DIR).filter((f) => f.endsWith(".md"));

  const posts = files.map((file) => {
    const slug = file.replace(/\.md$/, "");
    const source = fs.readFileSync(path.join(CONTENT_DIR, file), "utf-8");
    const { data } = matter(source);
    return {
      slug,
      title: data.title || slug,
      date: data.date || "",
      readTime: data.readTime || "",
      tags: data.tags || [],
      gradient: data.gradient || "linear-gradient(135deg, #3fb950, #2ea043)",
      color: data.color || "#3fb950",
      excerpt: data.excerpt || "",
      featured: data.featured || false,
    };
  });

  return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getFeaturedPost(): PostMeta | null {
  const posts = getAllPosts();
  return posts.find((p) => p.featured) || posts[0] || null;
}

export function getPostBySlug(slug: string): Post | null {
  try {
    const filePath = path.join(CONTENT_DIR, `${slug}.md`);
    if (!fs.existsSync(filePath)) return null;

    const source = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(source);

    return {
      slug,
      title: data.title || slug,
      date: data.date || "",
      readTime: data.readTime || "",
      tags: data.tags || [],
      gradient: data.gradient || "linear-gradient(135deg, #3fb950, #2ea043)",
      color: data.color || "#3fb950",
      excerpt: data.excerpt || "",
      featured: data.featured || false,
      content,
    };
  } catch {
    return null;
  }
}
