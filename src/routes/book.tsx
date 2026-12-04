import { createFileRoute, Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Download } from 'lucide-react';
import { PERSON_ID, SITE_URL, ldJson } from '../lib/seo';

export const Route = createFileRoute('/book')({
  head: () => {
    const title = 'Leadership Lessons That Matter When It Counts | Fayaz PM';
    const description = 'Observations and reflections inspired by the leadership voice of Illyas Kooliyankal. Written by Fayaz PM.';
    return {
      meta: [
        { title },
        { name: 'description', content: description },
        { name: 'keywords', content: 'leadership, cybersecurity, Illyas Kooliyankal, Fayaz PM, book, professional growth, leadership lessons, cybersecurity leadership' },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:type', content: 'book' },
        { property: 'og:image', content: `${SITE_URL}/book-cover.png` },
        { property: 'og:url', content: `${SITE_URL}/book` },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: title },
        { name: 'twitter:description', content: description },
        { name: 'twitter:image', content: `${SITE_URL}/book-cover.png` },
        ldJson({
            '@context': 'https://schema.org',
            '@type': 'Book',
            '@id': `${SITE_URL}/book#book`,
            name: 'Leadership Lessons That Matter When It Counts',
            description,
            url: `${SITE_URL}/book`,
            image: `${SITE_URL}/book-cover.png`,
            author: { '@type': 'Person', '@id': PERSON_ID, name: 'Fayaz PM' },
            about: { '@type': 'Person', name: 'Illyas Kooliyankal' },
            inLanguage: 'en',
            bookFormat: 'https://schema.org/EBook',
        }),
      ],
      links: [
        { rel: 'canonical', href: 'https://fayazpm.com/book' }
      ]
    };
  },
  component: BookPage,
});

function BookPage() {
  return (
    <div className="min-h-screen bg-background text-foreground pt-32 pb-24 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full pointer-events-none opacity-40">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute top-[20%] right-[-10%] w-[40%] h-[60%] rounded-full bg-accent/5 blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <Link 
          to="/" 
          className="inline-flex items-center text-sm font-medium text-muted-foreground hover:text-primary transition-colors mb-12 group"
        >
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Home
        </Link>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row gap-12 items-start"
        >
          {/* Cover Image Section */}
          <div className="w-full md:w-1/3 flex-shrink-0">
            <div className="rounded-xl overflow-hidden border border-border shadow-2xl relative group">
              <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 flex items-center justify-center backdrop-blur-sm">
                <a 
                  href="/Fayaz_PM_Career_Tribute_Book.pdf" 
                  target="_blank" 
                  rel="noreferrer"
                  className="bg-background text-foreground px-6 py-3 rounded-full font-medium shadow-xl hover:scale-105 transition-transform flex items-center gap-2"
                >
                  <BookOpen className="w-4 h-4" />
                  Read Book
                </a>
              </div>
              <img 
                src="/book-cover.png" 
                alt="Leadership Lessons That Matter When It Counts - Book Cover" 
                className="w-full h-auto object-cover"
              />
            </div>
            
            <a 
              href="/Fayaz_PM_Career_Tribute_Book.pdf" 
              target="_blank" 
              rel="noreferrer"
              className="mt-6 w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground py-3 rounded-lg font-medium hover:opacity-90 transition-opacity"
            >
              <Download className="w-4 h-4" />
              Download PDF
            </a>
          </div>

          {/* Content Section */}
          <div className="w-full md:w-2/3">
            <div className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-mono font-medium mb-4">
              PUBLICATION
            </div>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4 uppercase">
              Leadership Lessons <br className="hidden md:block"/> That Matter When It Counts
            </h1>
            <p className="text-xl text-muted-foreground mb-8 text-balance">
              Observations and reflections inspired by the leadership voice of Illyas Kooliyankal.
            </p>

            <article className="prose prose-invert prose-lg max-w-none" itemScope itemType="https://schema.org/Book">
              <meta itemProp="name" content="Leadership Lessons That Matter When It Counts" />
              <meta itemProp="author" content="Fayaz PM" />
              <meta itemProp="bookFormat" content="https://schema.org/EBook" />
              <meta itemProp="inLanguage" content="en" />
              
              <h2 className="text-2xl font-semibold mb-4 text-foreground">Overview</h2>
              <p className="text-muted-foreground leading-relaxed mb-6" itemProp="description">
                Most leadership advice sounds convincing—until pressure arrives. In moments of uncertainty, when outcomes are unclear and responsibility cannot be delegated, many confident voices fade. What remains visible then is not style, not titles, and not statements—but behavior repeated over time.
              </p>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                This book began there. Over several years of observing conversations, guidance, and leadership voices within the cybersecurity community, certain patterns became familiar. Advice was often loud but temporary. Support appeared briefly and moved on. Leadership was frequently visible only when success was already assured.
              </p>
              
              <p className="text-muted-foreground leading-relaxed mb-8">
                And then there were exceptions. For nearly four years, I observed the leadership voice and actions of Illyas Kooliyankal—not as a follower seeking inspiration, but as a professional paying attention to consistency over time. In a field shaped by pressure and uncertainty, consistency is not common.
              </p>

              <h2 className="text-2xl font-semibold mb-4 text-foreground">Table of Contents</h2>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-8">
                <li>Why These Leadership Lessons Matter</li>
                <li>There Is No Silver Bullet</li>
                <li>Cybersecurity Is Business Insurance</li>
                <li>Competing with Integrity</li>
                <li>Knowledge Is the Real Wealth</li>
                <li>The Spark That Creates Excellence</li>
                <li>Ownership When It Matters Most</li>
                <li>Authenticity Over Rehearsal</li>
                <li>What Endures</li>
                <li>Cybersecurity Belongs to the Curious</li>
              </ul>

              {/* AEO: Answer Engine Optimization FAQ Section */}
              <h2 className="text-2xl font-semibold mb-4 text-foreground mt-12">Frequently Asked Questions</h2>
              <div className="space-y-6" itemScope itemType="https://schema.org/FAQPage">
                <div itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                  <h3 className="text-xl font-medium text-foreground mb-2" itemProp="name">What is this book about?</h3>
                  <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                    <p className="text-muted-foreground" itemProp="text">
                      The book captures observations and reflections on consistent leadership behavior, specifically inspired by the leadership voice of Illyas Kooliyankal in the cybersecurity community. It focuses on enduring leadership lessons during times of pressure.
                    </p>
                  </div>
                </div>
                
                <div itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                  <h3 className="text-xl font-medium text-foreground mb-2" itemProp="name">Who is the author?</h3>
                  <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                    <p className="text-muted-foreground" itemProp="text">
                      The book is written by Fayaz PM, an AI and Cybersecurity specialist who spent years observing conversations, guidance, and leadership voices within the industry.
                    </p>
                  </div>
                </div>

                <div itemScope itemProp="mainEntity" itemType="https://schema.org/Question">
                  <h3 className="text-xl font-medium text-foreground mb-2" itemProp="name">Is the book available for download?</h3>
                  <div itemScope itemProp="acceptedAnswer" itemType="https://schema.org/Answer">
                    <p className="text-muted-foreground" itemProp="text">
                      Yes, you can read and download the full "Leadership Lessons That Matter When It Counts" book as a PDF directly from this page.
                    </p>
                  </div>
                </div>
              </div>

              {/* JSON-LD for rich snippets */}
              <script type="application/ld+json" dangerouslySetInnerHTML={{
                __html: JSON.stringify({
                  "@context": "https://schema.org",
                  "@graph": [
                    {
                      "@type": "Book",
                      "@id": `${SITE_URL}/book#book`,
                      "name": "Leadership Lessons That Matter When It Counts",
                      "author": {
                        "@type": "Person",
                        "@id": PERSON_ID,
                        "name": "Fayaz PM"
                      },
                      "about": "Observations and reflections inspired by the leadership voice of Illyas Kooliyankal.",
                      "inLanguage": "en",
                      "bookFormat": "https://schema.org/EBook",
                      "url": "https://fayazpm.com/book"
                    },
                    {
                      "@type": "FAQPage",
                      "mainEntity": [
                        {
                          "@type": "Question",
                          "name": "What is this book about?",
                          "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "The book captures observations and reflections on consistent leadership behavior, specifically inspired by the leadership voice of Illyas Kooliyankal in the cybersecurity community. It focuses on enduring leadership lessons during times of pressure."
                          }
                        },
                        {
                          "@type": "Question",
                          "name": "Who is the author?",
                          "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "The book is written by Fayaz PM, an AI and Cybersecurity specialist who spent years observing conversations, guidance, and leadership voices within the industry."
                          }
                        },
                        {
                          "@type": "Question",
                          "name": "Is the book available for download?",
                          "acceptedAnswer": {
                            "@type": "Answer",
                            "text": "Yes, you can read and download the full 'Leadership Lessons That Matter When It Counts' book as a PDF directly from this page."
                          }
                        }
                      ]
                    }
                  ]
                })
              }} />
            </article>
            
            <hr className="border-border my-10" />
            
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-foreground">Written by</p>
                <p className="text-sm text-muted-foreground">Fayaz P M</p>
              </div>
              <a 
                href="/Fayaz_PM_Career_Tribute_Book.pdf" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
              >
                Read Full Book <ArrowLeft className="w-4 h-4 ml-2 rotate-180" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
