import Link from "next/link";
import { BlogPost } from "@/data/site";

export default function BlogCard({ post }: { post: BlogPost }) {
  const date = new Date(post.date).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group block border-t border-charcoal/15 py-8 transition-colors duration-300 hover:border-gold"
    >
      <p className="eyebrow text-gold-dark mb-3">{post.category}</p>
      <h3 className="text-2xl md:text-3xl font-display leading-snug group-hover:text-gold-dark transition-colors duration-300">
        {post.title}
      </h3>
      <p className="text-sm text-charcoal/70 mt-3 leading-relaxed max-w-2xl">
        {post.excerpt}
      </p>
      <p className="text-xs text-charcoal/50 mt-4 tracking-wide">
        {date} &middot; {post.readTime}
      </p>
    </Link>
  );
}
