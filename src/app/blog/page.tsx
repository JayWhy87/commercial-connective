import type { Metadata } from "next";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { BlogCard } from "@/components/blog/BlogCard";
import { getAllPosts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Insights, guides, and practical advice for Australian commercial property professionals.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <SectionWrapper>
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold">
            <span className="text-electric-teal">Blog</span>
          </h1>
          <p className="mt-4 text-slate-grey max-w-xl mx-auto">
            Insights, guides, and practical advice for Australian commercial
            property professionals.
          </p>
        </div>

        {posts.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-slate-grey">No posts yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {posts.map((post) => (
              <BlogCard key={post.slug} post={post} />
            ))}
          </div>
        )}
      </div>
    </SectionWrapper>
  );
}
