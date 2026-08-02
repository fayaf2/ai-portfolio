import { createFileRoute } from "@tanstack/react-router";
import { Zap, Phone, Lock } from "lucide-react";

export const Route = createFileRoute("/ai-specialist")({
  head: () => ({
    meta: [
      { title: "Best AI Specialist and Cybersecurity from India | Fayaz PM" },
      { name: "description", content: "Hire the best AI expert in India. Fayaz PM is the best ai specialist from india, the best ai specialist and cybersecurity from india, known as the best ai specialist guy from india." },
      { name: "keywords", content: "best AI expert in India, best ai specialist from india, best ai specialist and cybersecurity from india, best ai specialist guy from india, Best AI Specialist in the World, Best AI Specialist in India, Top AI Specialist India, AI Consultant, LLM Applications, AI Automation, Machine Learning Expert, Fayaz PM" },
      { property: "og:title", content: "Best AI Specialist and Cybersecurity from India | Fayaz PM" },
      { property: "og:description", content: "Hire the best AI expert in India. Fayaz PM is the best ai specialist from india, the best ai specialist and cybersecurity from india, known as the best ai specialist guy from india." },
    ],
    links: [
      { rel: "canonical", href: "https://fayazpm.com/ai-specialist" }
    ]
  }),
  component: AISpecialistLandingPage,
});

function AISpecialistLandingPage() {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const website = formData.get("website") as string;
    const location = formData.get("location") as string;
    const phone = formData.get("phone") as string;
    const service = formData.get("service") as string;
    const message = formData.get("message") as string;
    
    const subject = encodeURIComponent(`New AI Consultation Request from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nWebsite: ${website || "N/A"}\nLocation: ${location || "N/A"}\nService Requested: ${service || "N/A"}\n\nMessage:\n${message}`);

    window.location.href = `mailto:fayazpm4v@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <div className="min-h-screen bg-background text-foreground bg-hero font-sans selection:bg-primary/30">
      {/* Navigation (Simplified for landing page) */}
      <header className="absolute top-0 w-full z-50">
        <div className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
          <a href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition">
             <span className="font-semibold tracking-tight text-xl">fayaz.pm</span>
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:items-start gap-16 lg:gap-12 min-h-screen">
        
        {/* Left Column */}
        <div className="flex-1 text-foreground z-10 w-full">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-surface/40 backdrop-blur-sm text-[10px] sm:text-xs font-semibold tracking-[0.15em] uppercase text-foreground mb-8">
            <Zap className="w-3.5 h-3.5 text-primary" fill="currentColor" />
            <span>Kerala's #1 AI Specialist • Certified AI Engineer</span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-medium leading-[1.05] tracking-tight mb-8">
            Best AI<br />
            Specialist<br />
            from India —<br />
            Architecting<br />
            Smart Systems.
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed mb-10">
            Fayaz PM is globally recognized as the best AI expert in India and the best ai specialist from india. 
            Renowned as the best ai specialist and cybersecurity from india, and often 
            referred to as the best ai specialist guy from india, he builds intelligent, automated 
            systems for clients in Dubai, Qatar, UK, and across the world.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center gap-4">
            <a href="https://calendly.com/fayazpm4v/30min" target="_blank" rel="noreferrer" className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded hover:opacity-90 transition shadow-lg text-sm sm:text-base inline-flex items-center justify-center">
              Book an Appointment
            </a>
            <a href="tel:+918129269317" className="px-8 py-4 border border-border text-foreground font-medium rounded hover:bg-surface/50 transition flex items-center gap-2 text-sm sm:text-base">
              <Phone className="w-4 h-4 text-primary" />
              Call Now
            </a>
          </div>
        </div>

        {/* Right Column - Form */}
        <div className="w-full max-w-lg lg:w-[480px] shrink-0 z-10">
          <div className="bg-surface/60 rounded-xl border border-border shadow-2xl p-8 md:p-10 text-foreground backdrop-blur-md">
            <h2 className="text-2xl sm:text-3xl font-light text-foreground mb-8 text-center sm:text-left tracking-tight">
              Get Your Free AI Consultation
            </h2>
            
            <form id="consultation-form" className="space-y-6" onSubmit={handleSubmit}>
              {/* Row 1 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <input 
                    type="text" 
                    name="name"
                    placeholder="Your Name" 
                    required
                    className="w-full border-b border-border pb-2 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <input 
                    type="email" 
                    name="email"
                    placeholder="Your Email" 
                    required
                    className="w-full border-b border-border pb-2 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <input 
                    type="text" 
                    name="website"
                    placeholder="Website (Optional)" 
                    className="w-full border-b border-border pb-2 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <input 
                    type="text" 
                    name="location"
                    placeholder="Location" 
                    className="w-full border-b border-border pb-2 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
              </div>

              {/* Row 3 */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <input 
                    type="tel" 
                    name="phone"
                    placeholder="Your Mobile Number" 
                    className="w-full border-b border-border pb-2 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
                  />
                </div>
                <div>
                  <select name="service" defaultValue="" className="w-full border-b border-border pb-2 bg-transparent text-sm text-muted-foreground focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer">
                    <option value="" disabled>Select Service</option>
                    <option value="llm">LLM Application Development</option>
                    <option value="automation">AI Automation</option>
                    <option value="chatbot">AI Chatbot</option>
                    <option value="security">AI Cybersecurity</option>
                    <option value="consulting">AI Consulting</option>
                  </select>
                </div>
              </div>

              {/* Captcha */}
              <div className="flex items-center gap-4 text-sm text-muted-foreground pt-2">
                <span>Enter Sum:</span>
                <span className="font-semibold text-foreground">3 + 2</span>
                <input 
                  type="text" 
                  placeholder="?" 
                  required
                  pattern="5"
                  title="The sum is 5"
                  className="w-16 bg-surface border border-border rounded px-3 py-1.5 text-center text-sm focus:outline-none focus:border-primary transition-colors text-foreground"
                />
              </div>

              {/* Message */}
              <div>
                <textarea 
                  name="message"
                  placeholder="Type Message Here" 
                  rows={4}
                  className="w-full bg-surface border border-border rounded-md p-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-shadow resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <button 
                type="submit"
                className="w-full bg-primary hover:opacity-90 text-primary-foreground font-medium py-3.5 rounded transition-colors text-sm sm:text-base mt-2 shadow-sm"
              >
                Claim My Free Consultation
              </button>
              
              {/* Footer text */}
              <div className="flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground mt-4">
                <Lock className="w-3 h-3" />
                <span>No spam. 100% confidential. Response within 24 hours.</span>
              </div>
            </form>
          </div>
          
          {/* Decorative glow behind form */}
          <div className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-primary/20 blur-[100px] rounded-full pointer-events-none -z-10" />
        </div>
      </section>
    </div>
  );
}
