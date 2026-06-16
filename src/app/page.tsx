import { HomeSections } from "@/components/sections/HomeSections";
import { getAllPosts } from "@/lib/blog";

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return <HomeSections posts={posts} />;
}
