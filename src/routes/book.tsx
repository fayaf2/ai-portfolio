import { createFileRoute, Link } from '@tanstack/react-router';
import { motion } from 'framer-motion';
import { ArrowLeft, BookOpen, Download } from 'lucide-react';

export const Route = createFileRoute('/book')({
  head: () => ({
    meta: [
      { title: 'Leadership Lessons That Matter When It Counts | Fayaz PM' },
      { name: 'description', content: 'Observations and reflections inspired by the leadership voice of Illyas Kooliyankal. Written by Fayaz PM.' },
    ],
  }),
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

            <div className="prose prose-invert prose-lg max-w-none">
              <h3 className="text-2xl font-semibold mb-4 text-foreground">Overview</h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                Most leadership advice sounds convincing—until pressure arrives. In moments of uncertainty, when outcomes are unclear and responsibility cannot be delegated, many confident voices fade. What remains visible then is not style, not titles, and not statements—but behavior repeated over time.
              </p>
              
              <p className="text-muted-foreground leading-relaxed mb-6">
                This book began there. Over several years of observing conversations, guidance, and leadership voices within the cybersecurity community, certain patterns became familiar. Advice was often loud but temporary. Support appeared briefly and moved on. Leadership was frequently visible only when success was already assured.
              </p>
              
              <p className="text-muted-foreground leading-relaxed mb-8">
                And then there were exceptions. For nearly four years, I observed the leadership voice and actions of Illyas Kooliyankal—not as a follower seeking inspiration, but as a professional paying attention to consistency over time. In a field shaped by pressure and uncertainty, consistency is not common.
              </p>

              <h3 className="text-2xl font-semibold mb-4 text-foreground">Table of Contents</h3>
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
            </div>
            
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
