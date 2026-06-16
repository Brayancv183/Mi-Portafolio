import { getAllPosts, getFeaturedPost } from "@/lib/blog";
import { Blog } from "@/components/sections/Blog";

export default function BlogPage() {
  const posts = getAllPosts();
  const featured = getFeaturedPost();

  return (
    <div className="pt-20">
      <Blog posts={posts} featured={featured} />
    </div>
  );
}
