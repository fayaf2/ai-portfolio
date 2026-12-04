import { createFileRoute, Link } from "@tanstack/react-router";
import { blogs } from "@/data/blogs";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import { PERSON_ID, SITE_URL, absoluteUrl, ldJson, socialMeta, toIsoDate } from "@/lib/seo";

export const Route = createFileRoute("/blog/$slug")({
  head: ({ params }) => {
    const blog = blogs.find((b) => b.slug === params.slug);
    if (!blog) return { meta: [{ title: "Blog Not Found | Fayaz PM" }, { name: "robots", content: "noindex" }] };
    const url = `${SITE_URL}/blog/${blog.slug}`;
    const published = toIsoDate(blog.date);
    return {
      meta: [
        ...socialMeta({
          title: `${blog.title} | Fayaz PM`,
          description: blog.summary,
          path: `/blog/${blog.slug}`,
          image: blog.image,
          type: "article",
        }),
        { property: "article:published_time", content: published },
        { property: "article:author", content: `${SITE_URL}/` },
        { property: "article:section", content: blog.tag },
        ldJson({
            "@context": "https://schema.org",
            "@type": "BlogPosting",
            "@id": `${url}#article`,
            mainEntityOfPage: url,
            url,
            headline: blog.title,
            description: blog.summary,
            image: absoluteUrl(blog.image),
            datePublished: published,
            dateModified: published,
            articleSection: blog.tag,
            inLanguage: "en",
            author: { "@type": "Person", "@id": PERSON_ID, name: "Fayaz PM", url: `${SITE_URL}/` },
            publisher: { "@type": "Person", "@id": PERSON_ID, name: "Fayaz PM" },
            isPartOf: { "@id": `${SITE_URL}/blogs#blog` },
        }),
      ],
      links: [{ rel: "canonical", href: url }],
    };
  },
  component: BlogPost,
});

function BlogPost() {
  const { slug } = Route.useParams();
  const blog = blogs.find((b) => b.slug === slug);

  if (!blog) {
    return (
      <div className="min-h-screen bg-background flex flex-col items-center justify-center text-foreground">
        <h1 className="text-4xl font-bold mb-4">Article Not Found</h1>
        <Link to="/" className="text-primary hover:underline font-medium flex items-center gap-2">
          <ArrowLeft className="w-4 h-4" /> Return Home
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground bg-hero">
      {/* Navbar Minimal */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/60 border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition font-medium">
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>
          <div className="font-mono text-sm font-semibold tracking-widest text-primary flex items-center gap-2">
            <span className="size-2 rounded-full bg-primary animate-pulse-dot" />
            fayaz.pm
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-12 md:py-20">
        <motion.article 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="mx-auto"
        >
          {/* Header */}
          <div className="mb-10 text-center">
            <div className="flex items-center justify-center gap-4 mb-6">
              <span className="font-mono text-xs text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full">{blog.tag}</span>
              <span className="font-mono text-xs text-muted-foreground">{blog.date}</span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6 text-balance text-foreground">
              {blog.title}
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-balance">
              {blog.summary}
            </p>
          </div>

          {/* Hero Image */}
          <div className="w-full aspect-[16/9] md:aspect-[2.5/1] overflow-hidden rounded-2xl border border-border mb-16 relative">
            <img src={blog.image} alt={blog.title} className="absolute inset-0 size-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>

          {/* Content with Custom Descendant Styles */}
          <div 
            className="max-w-3xl mx-auto text-foreground/90 
                       [&>p]:mb-6 [&>p]:text-lg [&>p]:leading-relaxed
                       [&>h3]:text-2xl [&>h3]:font-bold [&>h3]:mt-12 [&>h3]:mb-4 [&>h3]:text-foreground
                       [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul>li]:mb-2 [&>ul>li]:text-lg [&>ul>li]:leading-relaxed
                       [&>strong]:text-foreground [&>strong]:font-semibold"
            dangerouslySetInnerHTML={{ __html: blog.content }}
          />

          {/* Footer CTA */}
          <div className="max-w-3xl mx-auto mt-20 pt-10 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <div className="font-semibold text-lg">Written by Fayaz P M</div>
              <div className="text-sm text-muted-foreground">The AI Specialist</div>
            </div>
            <Link to="/" className="px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition">
              Explore My Work
            </Link>
          </div>
        </motion.article>
      </main>
    </div>
  );
}
