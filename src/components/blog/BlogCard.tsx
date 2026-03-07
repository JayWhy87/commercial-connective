import Link from "next/link";
import type { BlogPostMeta } from "@/types/blog";

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-AU", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function BlogCard({ post }: { post: BlogPostMeta }) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <article className="bg-white border border-gray-200 rounded-[--radius-card] p-6 shadow-sm h-full transition-all duration-300 hover:-translate-y-1 hover:border-electric-teal/50 hover:shadow-lg hover:shadow-electric-teal/20">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-electric-teal/10 text-electric-teal px-2 py-0.5 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h2 className="text-lg font-bold mb-2 group-hover:text-electric-teal transition-colors leading-snug">
          {post.title}
        </h2>

        {/* Excerpt */}
        <p className="text-slate-grey text-sm leading-relaxed mb-4 line-clamp-3">
          {post.excerpt}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-steel/50">
          <span className="text-xs text-slate-grey">{formatDate(post.date)}</span>

          <span className="text-electric-teal text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
            Read
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </span>
        </div>
      </article>
    </Link>
  );
}
