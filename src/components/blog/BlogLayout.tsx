import Link from "next/link";
import type { BlogPost } from "@/types/blog";

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return date.toLocaleDateString("en-AU", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function BlogLayout({ post }: { post: BlogPost }) {
  return (
    <article className="max-w-3xl mx-auto px-4 sm:px-6 py-12 md:py-section-sm">
      {/* Back link */}
      <Link
        href="/blog"
        className="text-slate-grey hover:text-electric-teal text-sm flex items-center gap-1 mb-8 transition-colors"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <polyline points="15 18 9 12 15 6" />
        </svg>
        Back to Blog
      </Link>

      {/* Header */}
      <header className="mb-10">
        <div className="flex flex-wrap gap-2 mb-4">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="text-xs bg-electric-teal/10 text-electric-teal px-2.5 py-1 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
          {post.title}
        </h1>
        <div className="mt-4 flex items-center gap-3 text-sm text-slate-grey">
          <span>{post.author}</span>
          <span>&middot;</span>
          <time>{formatDate(post.date)}</time>
        </div>
      </header>

      {/* Content */}
      <div className="prose-custom space-y-6 text-clean-white/90 leading-relaxed text-base sm:text-lg">
        {post.content.split("\n\n").map((paragraph, i) => {
          // Handle headings
          if (paragraph.startsWith("## ")) {
            return (
              <h2 key={i} className="text-2xl font-bold text-clean-white mt-10 mb-4">
                {paragraph.replace("## ", "")}
              </h2>
            );
          }
          if (paragraph.startsWith("### ")) {
            return (
              <h3 key={i} className="text-xl font-bold text-clean-white mt-8 mb-3">
                {paragraph.replace("### ", "")}
              </h3>
            );
          }
          // Handle list items
          if (paragraph.includes("\n- ")) {
            const items = paragraph.split("\n- ").filter(Boolean);
            return (
              <ul key={i} className="list-disc list-inside space-y-2 text-slate-grey">
                {items.map((item, j) => (
                  <li key={j}>{item.replace(/^- /, "")}</li>
                ))}
              </ul>
            );
          }
          // Regular paragraphs
          if (paragraph.trim()) {
            return (
              <p key={i} className="text-clean-white/80">
                {paragraph}
              </p>
            );
          }
          return null;
        })}
      </div>

      {/* Footer CTA */}
      <div className="mt-16 p-6 bg-deep-navy border border-steel rounded-[--radius-card] text-center">
        <h3 className="text-lg font-bold mb-2">Found this helpful?</h3>
        <p className="text-slate-grey text-sm mb-4">
          Try our free property calculators to put this knowledge into practice.
        </p>
        <Link
          href="/tools"
          className="inline-flex items-center gap-2 bg-blazing-amber text-midnight font-bold px-6 py-3 rounded-[--radius-card] hover:bg-molten-orange transition-colors"
        >
          Explore Tools
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </article>
  );
}
