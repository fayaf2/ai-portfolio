import { createFileRoute, Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { blogs } from '../data/blogs';
import { ArrowRight } from 'lucide-react';
import { PERSON_ID, SITE_URL, ldJson, socialMeta, toIsoDate } from '../lib/seo';

export const Route = createFileRoute('/blogs')({
  head: () => ({
    meta: [
      ...socialMeta({
        title: 'AI & Cybersecurity Blog | Fayaz PM',
        description: 'Articles on Artificial Intelligence, Cybersecurity, Large Language Models, RAG, AI agents and AI in the SOC by Fayaz PM, AI specialist from India working in Dubai.',
        path: '/blogs',
      }),
      ldJson({
          '@context': 'https://schema.org',
          '@type': 'Blog',
          '@id': `${SITE_URL}/blogs#blog`,
          url: `${SITE_URL}/blogs`,
          name: 'Fayaz PM — AI & Cybersecurity Blog',
          author: { '@id': PERSON_ID },
          publisher: { '@id': PERSON_ID },
          blogPost: blogs.map((b) => ({
            '@type': 'BlogPosting',
            headline: b.title,
            url: `${SITE_URL}/blog/${b.slug}`,
            datePublished: toIsoDate(b.date),
          })),
      }),
    ],
    links: [{ rel: 'canonical', href: `${SITE_URL}/blogs` }],
  }),
  component: BlogsPage,
});

function BlogsPage() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
            Insights & <span className="text-primary">Articles</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Deep technical dives into Artificial Intelligence, LLMs, and Cybersecurity.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((b, index) => (
            <motion.article 
              key={b.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="group relative flex flex-col items-start justify-between rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10 pointer-events-none" />
              
              <Link to={`/blog/$slug`} params={{ slug: b.slug }} className="absolute inset-0 z-20">
                <span className="sr-only">View Article</span>
              </Link>
              
              <div className="relative w-full h-48 mb-6 overflow-hidden rounded-xl border border-border/50 bg-muted">
                <img 
                  src={b.image} 
                  alt={b.title}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>

              <div className="relative z-30 flex-1">
                <div className="flex items-center gap-x-4 text-xs mb-4">
                  <time dateTime={b.date} className="text-muted-foreground font-mono">
                    {b.date}
                  </time>
                  <span className="relative z-10 rounded-full bg-primary/10 px-3 py-1.5 font-medium text-primary uppercase tracking-wider text-[10px]">
                    {b.tag}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">
                  {b.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground line-clamp-3">
                  {b.summary}
                </p>
              </div>

              <div className="relative z-30 mt-6 flex items-center text-sm font-semibold text-primary">
                Read Article <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
