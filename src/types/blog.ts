export type BlogPost = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  tags: string[];
  author: string;
  content: string;
};

export type BlogPostMeta = Omit<BlogPost, "content">;
