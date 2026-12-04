import { createFileRoute, Link } from "@tanstack/react-router";
import fayazUrl from "@/assets/fayaz.png";
import { DEFAULT_DESCRIPTION, DEFAULT_TITLE, PERSON_ID, SITE_URL, WEBSITE_ID, ldJson, socialMeta } from "@/lib/seo";

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${SITE_URL}/#profilepage`,
  url: `${SITE_URL}/`,
  name: DEFAULT_TITLE,
  description: DEFAULT_DESCRIPTION,
  isPartOf: { "@id": WEBSITE_ID },
  mainEntity: { "@id": PERSON_ID },
  about: { "@id": PERSON_ID },
  dateModified: "2026-12-04",
};
import { motion, Variants } from "framer-motion";
import { useState } from "react";
import { blogs } from "@/data/blogs";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Eye,
  Brain,
  FileText,
  Mic,
  ShieldCheck,
  MessageSquare,
  TrendingUp,
  MapPin,
  Building,
  Activity,
  Bot,
  Layers,
  BookOpen
} from "lucide-react";

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
};


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      ...socialMeta({ title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION, path: "/", type: "profile" }),
      { name: "keywords", content: "Fayaz PM, AI specialist India, AI expert Kerala, AI specialist Dubai, AI and cybersecurity specialist, AI Innovation Lead CyberShelter, AI Shieldware, LLM developer, RAG developer, AI agents, AI SOC, AI consultant India" },
      { name: "google-site-verification", content: "tL_QVxlLFFQrTZaoa1wA-1FwSoy28syKdpjWSM3crf8" },
      { property: "profile:first_name", content: "Fayaz" },
      { property: "profile:last_name", content: "PM" },
      ldJson(profilePageSchema),
    ],
    links: [
      { rel: "canonical", href: "https://fayazpm.com/" }
    ]
  }),
  component: Portfolio,
});

const skills = [
  "Python", "C++", "Java", "PHP", "MySQL",
  "PyTorch", "TensorFlow", "OpenCV", "LangChain", "OpenAI", "LLMs", "NLP",
  "Flask", "FastAPI", "React", "Firebase", "Twilio", "Play.ht",
  "AWS", "GCP", "Azure", "STM32", "Arduino", "Raspberry Pi",
  "Ethical Hacking", "IAM", "Cloud Security", "Power BI", "Figma",
];

const experience = [
  {
    year: "Jun 2026 — Now",
    role: "AI Innovation Lead — Cybersecurity",
    org: "CyberShelter",
    desc: "Leading AI innovation across cybersecurity products — fusing LLMs, automation and threat-intel into secure, production-grade systems.",
  },
  {
    year: "Sep 2025 — Now",
    role: "AI & Cybersecurity Specialist",
    org: "CyberShelter · Dubai, UAE",
    desc: "Building secure, intelligent systems that bridge cutting-edge AI with robust cybersecurity — IAM, cloud security, AI SOC playbooks.",
  },
  {
    year: "Oct 2024 — Now",
    role: "Founder",
    org: "AI Shieldware",
    desc: "Founder of AI Shieldware — an AI-powered emergency & safety assistant. Voice commands, object detection and real-time alerting, live on Play Store.",
  },
  {
    year: "May 2023 — May 2025",
    role: "AI Technician",
    org: "Kvartha World News",
    desc: "Designed AI prompting frameworks, automation pipelines and CI/CD for newsroom workflows — summarization, headlines, fact-check assistance, cost & latency optimisation.",
  },
  {
    year: "Jan 2023 — Aug 2024",
    role: "Artificial Intelligence Developer",
    org: "SJF Technology Pvt. Ltd. · Kerala, India",
    desc: "Designed an AI voice chat assistant and an AI Help Desk Bot. Integrated NLP and speech recognition for scalable, human-like automation.",
  },
  {
    year: "Jun 2024 — Jul 2024",
    role: "AI Intern",
    org: "Secneural LLC · Doha, Qatar",
    desc: "Hands-on real-time AI projects — automation pipelines and intelligent classification systems for production workloads.",
  },
  {
    year: "May 2023 — May 2024",
    role: "Data Science & Machine Learning",
    org: "TECHMAGHI",
    desc: "Applied ML and data-science engagements — modelling, feature engineering, evaluation and deployment support.",
  },
  {
    year: "May 2023 — Jan 2024",
    role: "Graphic Designer",
    org: "Brototype · Bengaluru",
    desc: "Brand systems, video edits and UI/UX material for startup launches and product storytelling.",
  },
  {
    year: "Aug 2022 — Feb 2024",
    role: "Founder",
    org: "AI Clothing 4U",
    desc: "Founded a personalised clothing-suggestion product driven by AI style detection and user preferences.",
  },
  {
    year: "Sep 2019 — Apr 2023",
    role: "Technical Lead",
    org: "Kvartha World News · Kasaragod",
    desc: "Led the technical stack for digital journalism — tooling, integrations and AI-assisted media systems.",
  },
  {
    year: "2021",
    role: "Coordinator / Motivational Speaker",
    org: "Junior Chamber International",
    desc: "Talks on AI, leadership and cybersecurity for student innovators across regional chapters.",
  },
];

const projects = [
  { name: "AI Shieldware", tag: "Live on Play Store", desc: "Android safety app with real-time AI alerts, voice commands, object detection and threat defence.", stack: ["Android", "Kotlin", "Flask", "Firebase", "Twilio", "OpenCV"], href: "https://play.google.com/store/apps/details?id=aishieldware.app", image: "https://i.ibb.co/7B9GSpW/AI-SHEILDWARE-fn-removebg-preview.png", github: "" },
  { name: "AI Document Parsing System", tag: "Enterprise", desc: "Extracts structured data from unstructured DOC/DOCX reports — images, vulnerabilities, metadata.", stack: ["Python", "Flask", "python-docx", "PyWin32", "OpenAI"], href: "#", image: "https://i.ibb.co/JT8D2WZ/2493063-Blog-AI-Document-Processing-Complete-Guide-1200-X600-OPTION-1-111224.jpg", github: "https://github.com/fayaf2/AI-Document-Parsing" },
  { name: "AI Doc Chat", tag: "RAG", desc: "Upload documents and chat with them. Precise answers grounded in your own files.", stack: ["Python", "LangChain", "OpenAI", "Streamlit"], href: "#", image: "https://i.ibb.co/hxvDJRcP/1-ef-1-F5j-Yj-TPNPQ-3w-RJ5vg.jpg", github: "https://github.com/fayaf2/AI-DOC-CHAT" },
  { name: "AI Image Generator", tag: "Web", desc: "Text-to-image tool wrapped in a clean web UI on top of DALL·E and Stable Diffusion.", stack: ["Python", "Flask", "OpenAI", "JS"], href: "#", image: "https://i.ibb.co/xKFhrLgJ/ai-image-generator-hero-image.png", github: "https://github.com/fayaf2" },
  { name: "Voice Assistant EVA", tag: "Desktop", desc: "A natural-language desktop assistant that understands and acts on smart commands.", stack: ["Python", "SpeechRecognition", "TTS"], href: "#", image: "https://i.ibb.co/jvdKJstW/images.jpg", github: "https://github.com/fayaf2/Helping-Mode" },
  { name: "Helping Mode + YOLO", tag: "Vision", desc: "Voice-triggered real-time object detection mode for personal safety scenarios.", stack: ["YOLOv2", "Python", "OpenCV"], href: "#", image: "https://i.ibb.co/Q3HQjXCd/Object-detection-Real-world-applications-and-benefits.png", github: "https://github.com/fayaf2" },
  { name: "AI Voice Chatbot Robo", tag: "Voice cloning", desc: "Personalised chatbot that listens and replies in a cloned human voice.", stack: ["JS", "HTML", "Play.ht", "SpeechRec"], href: "#", image: "https://i.ibb.co/Rkqwky6Q/IMG-4433.jpg", github: "https://github.com/fayaf2/Voice-Chat-bot-Robo" },
  { name: "Eyemate — Smart Glass", tag: "Hardware", desc: "AI glasses for visually impaired users — ultrasonic sensing with audio output.", stack: ["Arduino", "Python", "Ultrasonic"], href: "#", image: "https://i.ibb.co/Fb0DpNLJ/torchit-jyoti-ai-smart-glass-for-the-visually-impaired-500x500.webp", github: "https://github.com/fayaf2/EyeMate" },
  { name: "Voice Translation in Calls", tag: "Realtime", desc: "Live translation layer inside video calls so people can talk across languages.", stack: ["WebRTC", "Node.js", "Google Translate"], href: "#", image: "https://i.ibb.co/4gKKt5JR/online-meetings-with-live-translation-min.webp", github: "https://github.com/fayaf2" },
  { name: "AI Food Classification", tag: "ML", desc: "Image-recognition food classifier with nutrition suggestions.", stack: ["TensorFlow", "Python", "OpenCV", "Flask"], href: "#", image: "https://i.ibb.co/3JBbpkH/Application.webp", github: "https://github.com/fayaf2/ai-food-classification" },
  { name: "AI Chatbot Assistant", tag: "NLP", desc: "Conversational AI that simulates human-like responses and answers queries in real time.", stack: ["Python", "Flask", "OpenAI", "LangChain", "Streamlit"], href: "#", image: "https://i.ibb.co/svDmPX5Y/g0-YTRh7u-RHpb-WQg-SZz62b-O050.jpg", github: "https://github.com/fayaf2/ai-chatbot/" },
  { name: "JobFlow AI", tag: "Product", desc: "AI job application system — resume generation, opportunity matching and auto-apply.", stack: ["React", "Flask", "OpenAI", "MongoDB"], href: "#", image: "https://i.ibb.co/gZm96DHs/ai-isnt-here-to-take-your-job-but-help-you-work-better.webp", github: "https://github.com/fayaf2/jobflow-ai" },
  { name: "Anonymous Article Platform", tag: "Web", desc: "Secure web app for posting articles anonymously — focused on mental health and expression.", stack: ["Flask", "HTML", "Python"], href: "#", image: "https://i.ibb.co/4g7d1vJL/images-1.jpg", github: "https://github.com/fayaf2/Secret-Files" },
  { name: "AI Clothing 4U", tag: "Founder project", desc: "Personalised clothing suggestion system using AI-driven style detection.", stack: ["AI Model", "Flask", "Image Analysis"], href: "#", image: "https://i.ibb.co/ynWr0PRZ/TE1-copy.png", github: "https://github.com/fayaf2" },
  { name: "KEAM Mock Test Platform", tag: "Edtech", desc: "Student-friendly KEAM mock-test platform with auto-scoring and question analytics.", stack: ["HTML", "CSS", "JS", "Firebase"], href: "#", image: "https://i.ibb.co/N63SgHf4/04caa353-c406-4811-969d-ab13636c7f05-CI.jpg", github: "https://github.com/fayaf2/keam" },
  { name: "Jarvis Voice AI", tag: "Voice AI", desc: "Multi-functional voice AI chatbot for help-desk automation and natural interaction.", stack: ["Python", "NLP", "Speech"], href: "#", image: "", github: "" },
];

const testimonials: Array<{
  title: string;
  body: string;
  type: "video" | "poster";
  videoId?: string;
  image?: string;
  href?: string;
}> = [
  { title: "News Coverage 1", body: "AI Shieldware featured as a smart safety companion that warns users in real-time about mobile threats.", type: "video", videoId: "sZORu0pQ788" },
  { title: "News Coverage 2", body: "Media discusses how this student-made app is alerting users against Wi-Fi traps and fraud apps.", type: "video", videoId: "V09VzwOwLis" },
  { title: "News Coverage 3", body: "Regional reports call AI Shieldware a must-have app for students and the general public alike.", type: "video", videoId: "ntc9g3b_JO8" },
  { title: "News Coverage 4", body: "News anchor highlights how AI Shieldware transforms phones into protective shields with smart alerts.", type: "video", videoId: "dADBl_49cEs" },
  { title: "News Poster", body: "Media poster showing the buzz around AI Shieldware across student communities and local newsrooms.", type: "poster", image: "https://i.ibb.co/GQcP0hP2/Whats-App-Image-2025-06-19-at-1-02-43-PM.jpg", href: "https://ibb.co/Qvrmf5mN" },
  { title: "News Coverage 5", body: "Jarvis Robot Assistant was covered as a futuristic AI interface that listens and responds in real-time, developed locally.", type: "video", videoId: "WvWuOOA3j-Q" },
  { title: "News Coverage 6", body: "AI Jarvis robot captured public interest as a local innovation replicating voice-command smart control like Iron Man.", type: "video", videoId: "rAf8nRzG-Ug" },
  { title: "AI Robot Poster", body: "A news-poster announcing the JARVIS AI robot project and its rising recognition in engineering circuits.", type: "poster", image: "https://i.ibb.co/k6wbX5gc/Whats-App-Image-2025-06-19-at-1-10-53-PM.jpg", href: "https://ibb.co/M5tw7ZDN" },
  { title: "Press Highlight Poster", body: "Media appreciation poster showcasing AI innovation impact led by student Fayaz PM.", type: "poster", image: "https://i.ibb.co/CpFWM03K/Whats-App-Image-2025-06-19-at-1-08-27-PM.jpg", href: "https://ibb.co/DPnL8KHf" },
];



const certs = [
  { name: "AI Security & Governance", org: "Google", year: "2025" },
  { name: "Gemini in Google Drive", org: "Google", year: "2025" },
  { name: "AI Prompting", org: "Dubai Future Foundation", year: "2025" },
  { name: "Google Generative AI", org: "Google", year: "2024" },
  { name: "Large Language Models", org: "Simplilearn", year: "2024" },
  { name: "Machine Learning with Python", org: "IBM / Cognitive Class", year: "2024" },
  { name: "Data Analysis with Python", org: "freeCodeCamp", year: "2024" },
  { name: "AI-Powered Performance Ads", org: "Google Skillshop", year: "2024" },
  { name: "Google Analytics", org: "Google Skillshop", year: "2024" },
  { name: "Power BI Certification", org: "Microsoft", year: "2024" },
  { name: "LearnTube AI & Data Analytics", org: "LearnTube.ai", year: "2024" },
  { name: "Programming in HTML5 / JS / CSS3", org: "Microsoft", year: "—" },
  { name: "E-Commerce Level 1.1", org: "Flipkart", year: "2023" },
];

const expertiseData = [
  {
    category: "Computer Vision",
    icon: <Eye className="w-8 h-8" />,
    items: [
      "YOLOv2 – Object Detection",
      "Custom Object Detection Pipeline",
      "Image processing models for document analysis"
    ]
  },
  {
    category: "Large Language Models (LLMs)",
    icon: <Brain className="w-8 h-8" />,
    items: [
      "Google Gemini API",
      "Vulnerability Assessment (VAPT/AVAPT)",
      "SOC Incident Analysis",
      "Risk Scoring",
      "Log Parsing",
      "Report Generation",
      "Remediation Recommendations",
      "Prompt-engineered AI assistants for cybersecurity"
    ]
  },
  {
    category: "Document AI",
    icon: <FileText className="w-8 h-8" />,
    items: [
      "DOCX Analysis Model",
      "PDF Processing Pipeline",
      "OCR-assisted document extraction",
      "AI-powered report understanding",
      "Automatic image extraction from reports"
    ]
  },
  {
    category: "Speech AI",
    icon: <Mic className="w-8 h-8" />,
    items: [
      "Speech Recognition",
      "Speech-to-Text (STT)",
      "Text-to-Speech (TTS)",
      "Voice Command Classification",
      "Wake-word based assistant (Jarvis/EVA)"
    ]
  },
  {
    category: "Cybersecurity AI",
    icon: <ShieldCheck className="w-8 h-8" />,
    items: [
      "AI Vulnerability Assessment",
      "AI Pentest Report Analyzer",
      "AI Risk Prioritization",
      "AI SOC Dashboard",
      "Threat Intelligence Enrichment",
      "Automated Incident Response",
      "Log Classification",
      "Attack Pattern Detection",
      "MITRE ATT&CK Mapping",
      "Red Team Activity Detection",
      "AI Checklist Verification for Pentesters"
    ]
  },
  {
    category: "NLP Models",
    icon: <MessageSquare className="w-8 h-8" />,
    items: [
      "Named Entity Recognition (PII Detection)",
      "Text Classification",
      "Information Extraction",
      "Report Summarization",
      "Question Answering",
      "Recommendation Generation"
    ]
  },
  {
    category: "Prediction / Analytics",
    icon: <TrendingUp className="w-8 h-8" />,
    items: [
      "Property Valuation AI",
      "Rental Price Prediction",
      "Market Trend Analysis",
      "Appreciation Prediction",
      "Risk Prediction"
    ]
  },
  {
    category: "Mapping & Location AI",
    icon: <MapPin className="w-8 h-8" />,
    items: [
      "Google Maps Location Processing",
      "Geolocation Analysis",
      "Map-based Property Search"
    ]
  },
  {
    category: "Real Estate AI",
    icon: <Building className="w-8 h-8" />,
    items: [
      "Smart Property Search",
      "AI Property Recommendation",
      "AI Valuation Engine",
      "Rent Yield Estimation"
    ]
  },
  {
    category: "Assistive AI",
    icon: <Activity className="w-8 h-8" />,
    items: [
      "Voice-controlled Disability Assistant",
      "Helping Mode",
      "Smart Object Detection",
      "Emergency Alert System",
      "SMS Notification Integration"
    ]
  },
  {
    category: "AI Agents",
    icon: <Bot className="w-8 h-8" />,
    items: [
      "E Voice Assistant",
      "Jarvis-like Desktop Assistant",
      "Help Desk Robo",
      "AI Phone Assistant"
    ]
  },
  {
    category: "Models & Libraries Used",
    icon: <Layers className="w-8 h-8" />,
    items: [
      "YOLOv2",
      "Google Gemini API",
      "Browser Speech Recognition API",
      "Text-to-Speech Engines",
      "OCR libraries",
      "OpenCV",
      "Twilio API",
      "Flask (deployment)",
      "JavaScript Speech APIs"
    ]
  }
];

function Portfolio() {
  return (
    <div className="min-h-screen bg-background text-foreground bg-hero">
      <Nav />
      <Hero />
      <Marquee />
      <About />
      <Experience />
      <Expertise />
      <Projects />
      <Books />
      <BlogsSection />
      <Testimonials />
      <Certs />
      <FAQSection />
      <Contact />
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-background/60 border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-0">
        <div className="flex items-center justify-between w-full md:w-auto">
          <a href="#top" className="flex items-center gap-2 font-mono text-sm">
            <span className="size-2 rounded-full bg-primary animate-pulse-dot" />
            <span className="font-semibold">fayaz.pm</span>
          </a>
          <a href="https://www.linkedin.com/in/fayaz-pm/" target="_blank" rel="noreferrer"
             className="md:hidden text-xs px-3 py-1.5 rounded bg-primary text-primary-foreground font-medium hover:opacity-90 transition">
            LinkedIn ↗
          </a>
        </div>
        <nav className="flex items-center gap-6 md:gap-8 text-sm text-muted-foreground overflow-x-auto whitespace-nowrap no-scrollbar pb-2 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0">
          <a href="#about" className="hover:text-foreground transition">About</a>
          <a href="#work" className="hover:text-foreground transition">Work</a>
          <a href="#expertise" className="hover:text-foreground transition">Expertise</a>
          <a href="#projects" className="hover:text-foreground transition">Projects</a>
          <a href="#books" className="hover:text-foreground transition">Books</a>
          <a href="#blog" className="hover:text-foreground transition">Blog</a>
          <a href="#press" className="hover:text-foreground transition">Press</a>
          <a href="#certs" className="hover:text-foreground transition">Certs</a>
          <a href="#faq" className="hover:text-foreground transition">FAQ</a>
          <a href="#contact" className="hover:text-foreground transition">Contact</a>
        </nav>
        <div className="hidden md:flex items-center gap-4">
          <a href="https://calendly.com/fayazpm4v/30min" target="_blank" rel="noreferrer"
             className="text-sm px-4 py-2 rounded-md border border-primary text-primary font-medium hover:bg-primary/10 transition">
            Book Meeting
          </a>
          <a href="https://www.linkedin.com/in/fayaz-pm/" target="_blank" rel="noreferrer"
             className="text-sm px-4 py-2 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90 transition">
            LinkedIn ↗
          </a>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative max-w-7xl mx-auto px-6 pt-20 pb-24 md:pt-32 md:pb-40 overflow-hidden">
      <div className="grid md:grid-cols-12 gap-12 items-center">
        <motion.div 
          initial="hidden" 
          animate="visible" 
          variants={staggerContainer} 
          className="md:col-span-7 z-10"
        >
          <motion.div variants={fadeInUp} className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            Fayaz P M
          </motion.div>
          <motion.h1 variants={fadeInUp} className="text-5xl sm:text-6xl md:text-7xl lg:text-[6.5rem] font-bold leading-[1.1] md:leading-[1.05] tracking-tight max-w-[90vw] md:max-w-none">
            <span className="bg-gradient-to-r from-green-400 to-yellow-400 bg-clip-text text-transparent">Building the</span>
            <br className="hidden md:block"/>
            <span className="md:hidden"> </span>
            <span className="bg-gradient-to-r from-green-400 to-yellow-400 bg-clip-text text-transparent">Future's</span>
            <br className="hidden md:block"/>
            <span className="md:hidden"> </span>
            <span className="text-foreground">Smartest AI &</span>
            <br className="hidden md:block"/>
            <span className="md:hidden"> </span>
            <span className="text-foreground">Secure Systems.</span>
          </motion.h1>
          <motion.p variants={fadeInUp} className="mt-8 text-xl md:text-2xl text-muted-foreground max-w-xl">
            Brilliant in AI. Relentless in Impact.
          </motion.p>

          <motion.div variants={fadeInUp} className="mt-8 flex flex-wrap items-center gap-4">
            <a href="https://calendly.com/fayazpm4v/30min" target="_blank" rel="noreferrer" className="px-8 py-4 bg-primary text-primary-foreground font-semibold rounded hover:opacity-90 transition shadow-lg text-sm sm:text-base inline-flex items-center justify-center">
              Book an Appointment
            </a>
            <a href="#contact" className="px-8 py-4 border border-border text-foreground font-medium rounded hover:bg-surface/50 transition flex items-center gap-2 text-sm sm:text-base">
              Get in touch
            </a>
          </motion.div>
          
          <motion.div variants={fadeInUp} className="mt-14 flex flex-wrap items-center gap-8 font-mono text-sm tracking-widest uppercase text-muted-foreground">
            <span className="flex items-center gap-2"><span className="text-green-500 text-lg">⚙</span> AI INNOVATOR</span>
            <span className="flex items-center gap-2"><span className="text-green-500 text-lg">⌘</span> PROBLEM SOLVER</span>
            <span className="flex items-center gap-2"><span className="text-green-500 text-lg">⚡</span> FUTURE BUILDER</span>
          </motion.div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="md:col-span-5 relative mt-20 md:mt-0 flex justify-end"
        >
          <div className="relative w-full max-w-[450px]">
            {/* Top Right Labels */}
            <div className="absolute -top-8 md:-top-10 right-0 z-20 flex flex-wrap justify-end gap-2 md:gap-3 font-medium tracking-[0.15em] md:tracking-[0.2em] text-[10px] md:text-xs text-muted-foreground drop-shadow-sm w-max max-w-[90vw]">
              <span>VISIONARY.</span>
              <span>INNOVATOR.</span>
              <span>AI LEADER.</span>
              <span className="text-green-500">GAME CHANGER.</span>
            </div>

            <div className="relative aspect-[4/5] md:aspect-auto md:h-[600px] w-full rounded-2xl overflow-hidden border border-border/50 noise z-10">
              <img
                src={fayazUrl}
                alt="Portrait of Fayaz PM, AI specialist and cybersecurity expert from Kasaragod, India, working in Dubai"
                className="absolute inset-0 size-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
            </div>

            {/* Script Text - Placed OUTSIDE overflow-hidden container */}
            <div 
              className="absolute -bottom-8 md:-bottom-10 right-2 md:right-8 z-30 pointer-events-none text-right" 
              style={{ fontFamily: "'Brush Script MT', 'cursive'", fontStyle: "italic", fontSize: "clamp(1.8rem, 4.5vw, 3.5rem)", lineHeight: "1", color: "#22c55e", transform: "rotate(-6deg)", textShadow: "0px 4px 15px rgba(0,0,0,0.8)", whiteSpace: "nowrap" }}
            >
              Built Different.<br/>
              Built for What's Next.
            </div>
            
            <div className="absolute top-1/4 -left-10 size-64 rounded-full bg-green-500/10 blur-3xl pointer-events-none" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [...skills, ...skills];
  return (
    <div className="border-y border-border bg-surface/40 overflow-hidden">
      <div className="flex animate-marquee gap-12 py-5 whitespace-nowrap font-mono text-sm text-muted-foreground">
        {items.map((s, i) => (
          <span key={i} className="flex items-center gap-12">
            {s}<span className="text-primary">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionHeader({ kicker, title }: { kicker: string; title: string }) {
  return (
    <motion.div 
      initial="hidden" 
      whileInView="visible" 
      viewport={{ once: true, amount: 0.2 }}
      variants={fadeInUp} 
      className="mb-14"
    >
      <div className="font-mono text-xs text-primary mb-3">{kicker}</div>
      <h2 className="text-4xl md:text-5xl font-bold tracking-tight max-w-2xl text-balance">{title}</h2>
    </motion.div>
  );
}

function About() {
  return (
    <section id="about" className="max-w-7xl mx-auto px-6 py-24 md:py-32 overflow-hidden">
      <SectionHeader kicker="01 — ABOUT" title="AI engineer, cybersecurity specialist, and relentless builder." />
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="grid md:grid-cols-2 gap-12 text-lg leading-relaxed text-muted-foreground"
      >
        <motion.p variants={fadeInUp}>
          With strong command of Python, C++, Java, PHP and MySQL, I specialise in building
          intelligent systems that bridge AI with real-world applications. Over 5+ years across
          AI automation, <span className="text-foreground">LLMs, NLP, computer vision</span> and
          AI-SOC tooling — shipping voice assistants, document parsers, threat-detection systems
          and the occasional smart device.
        </motion.p>
        <motion.p variants={fadeInUp}>
          Beyond shipping, I run workshops on cybersecurity, ethical hacking, ML and modern AI
          toolchains for students and professionals. I've led teams under IEDC, IEEE and academic
          programs, and I'm always up for a conversation about a hard problem worth solving.
          Based in <span className="text-foreground">Kasaragod, India</span> · working out of
          <span className="text-foreground"> Dubai, UAE</span>.
        </motion.p>
      </motion.div>
    </section>
  );
}

function Experience() {
  return (
    <section id="work" className="max-w-7xl mx-auto px-6 py-24 md:py-32 overflow-hidden">
      <SectionHeader kicker="02 — EXPERIENCE" title="Selected work across AI, security, media and product." />
      <motion.ol 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="relative border-l border-border ml-3"
      >
        {experience.map((e, i) => (
          <motion.li variants={fadeInUp} key={i} className="pl-8 pb-12 last:pb-0 relative group">
            <span className="absolute -left-[7px] top-1.5 size-3 rounded-full bg-primary glow-primary" />
            <div className="font-mono text-xs text-muted-foreground">{e.year}</div>
            <h3 className="text-2xl font-semibold mt-2 group-hover:text-primary transition">{e.role}</h3>
            <div className="text-accent text-sm mt-1">{e.org}</div>
            <p className="mt-3 text-muted-foreground max-w-2xl">{e.desc}</p>
          </motion.li>
        ))}
      </motion.ol>
    </section>
  );
}

function Expertise() {
  return (
    <section id="expertise" className="max-w-7xl mx-auto px-6 py-24 md:py-32 overflow-hidden">
      <SectionHeader kicker="03 — EXPERTISE & TECHNOLOGIES" title="AI/ML models and technologies I've trained and integrated." />
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        {expertiseData.map((category) => (
          <motion.div variants={fadeInUp} key={category.category} className="rounded-xl border border-border bg-surface/40 p-6 hover:border-primary transition-colors flex flex-col">
            <div className="flex items-center gap-3 mb-5 border-b border-border/50 pb-4">
              <div className="flex-shrink-0 text-primary">{category.icon}</div>
              <h3 className="text-base font-semibold leading-tight">{category.category}</h3>
            </div>
            <ul className="space-y-3 text-sm text-muted-foreground flex-1">
              {category.items.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="text-primary mt-0.5 text-xs">▹</span>
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projects" className="max-w-7xl mx-auto px-6 py-24 md:py-32 overflow-hidden">
      <SectionHeader kicker="04 — PROJECTS" title="Things I've built. Most live, some experimental." />
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
      >
        {projects.map((p) => {
          const mainLink = p.github && p.github !== "#" ? p.github : (p.href !== "#" ? p.href : undefined);
          return (
            <motion.article variants={fadeInUp} key={p.name} className="group flex flex-col relative rounded-xl border border-border bg-surface/60 hover:border-primary hover:-translate-y-1 transition-all duration-300 overflow-hidden">
              {p.image && (
                <a href={mainLink || "#"} target={mainLink ? "_blank" : undefined} rel="noreferrer" className="relative aspect-[16/9] w-full overflow-hidden border-b border-border block">
                  <img src={p.image} alt={p.name} className="absolute inset-0 size-full object-cover group-hover:scale-105 transition duration-500" />
                </a>
              )}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div className="font-mono text-[10px] text-primary uppercase tracking-wider">{p.tag}</div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{p.name}</h3>
                <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{p.desc}</p>
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {p.stack.map((s) => (
                    <span key={s} className="text-[10px] font-mono px-2 py-1 rounded bg-surface-2 text-muted-foreground border border-border">{s}</span>
                  ))}
                </div>
                
                <div className="flex justify-between items-center mt-auto">
                  {p.href && p.href !== "#" ? (
                    <a href={p.href} target="_blank" rel="noreferrer" className="bg-surface-2 px-4 py-1 rounded text-sm text-foreground hover:bg-border transition">
                      Visit
                    </a>
                  ) : (
                    <div /> 
                  )}
                  {p.github && p.github !== "#" && (
                    <a href={p.github} target="_blank" rel="noreferrer" className="bg-primary text-primary-foreground px-4 py-1 rounded text-sm hover:opacity-90 transition">
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          );
        })}
      </motion.div>
    </section>
  );
}

function BlogsSection() {
  const [showAll, setShowAll] = useState(false);
  const displayedBlogs = showAll ? blogs : blogs.slice(0, 6);

  return (
    <section id="blog" className="max-w-7xl mx-auto px-6 py-24 md:py-32 overflow-hidden">
      <SectionHeader kicker="05 — AI BLOG" title="Insights, research, and technical deep dives." />
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {displayedBlogs.map((b) => (
          <motion.article 
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            variants={fadeInUp}
            key={b.title} 
            className="group flex flex-col relative rounded-xl border border-border bg-surface/60 hover:border-primary hover:-translate-y-1 transition-all duration-300 overflow-hidden"
          >
            <Link to="/blog/$slug" params={{ slug: b.slug }} className="relative aspect-[16/9] w-full overflow-hidden border-b border-border block">
              <img src={b.image} alt={b.title} className="absolute inset-0 size-full object-cover group-hover:scale-105 transition duration-500" />
            </Link>
            <div className="p-6 flex flex-col flex-1">
              <div className="flex items-start justify-between mb-4">
                <div className="font-mono text-[10px] text-primary uppercase tracking-wider">{b.tag}</div>
                <div className="font-mono text-[10px] text-muted-foreground">{b.date}</div>
              </div>
              <h3 className="text-xl font-semibold mb-2">{b.title}</h3>
              <p className="text-sm text-muted-foreground mb-5 leading-relaxed">{b.summary}</p>
              
              <div className="mt-auto">
                <Link to="/blog/$slug" params={{ slug: b.slug }} className="text-primary font-medium text-sm hover:underline transition">
                  Read Article →
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      
      {!showAll && (
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mt-12 flex justify-center"
        >
          <button 
            onClick={() => setShowAll(true)}
            className="px-6 py-3 rounded-full border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors font-medium text-sm"
          >
            Load More Articles
          </button>
        </motion.div>
      )}
    </section>
  );
}

function Testimonials() {
  return (
    <section id="press" className="max-w-7xl mx-auto px-6 py-24 md:py-32 overflow-hidden">
      <SectionHeader kicker="06 — PRESS & TESTIMONIALS" title="What media and the community say." />
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
      >
        {testimonials.map((t) => {
          const href =
            t.type === "video"
              ? `https://www.youtube.com/watch?v=${t.videoId}`
              : t.href ?? "#";
          const thumb =
            t.type === "video"
              ? `https://i.ytimg.com/vi/${t.videoId}/hqdefault.jpg`
              : t.image!;
          return (
            <motion.figure
              variants={fadeInUp}
              key={t.title}
              className="group rounded-xl border border-border bg-surface/60 overflow-hidden hover:border-primary transition flex flex-col"
            >
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="relative block aspect-video overflow-hidden bg-surface-2"
              >
                <img
                  src={thumb}
                  alt={t.title}
                  loading="lazy"
                  className="absolute inset-0 size-full object-cover group-hover:scale-105 transition duration-500"
                />
                {t.type === "video" && (
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="size-14 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition">
                      <svg viewBox="0 0 24 24" className="size-6 ml-1" fill="currentColor">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </span>
                  </span>
                )}
              </a>
              <figcaption className="p-5">
                <div className="font-mono text-[10px] text-primary uppercase mb-2">
                  {t.type === "video" ? "★ Video Coverage" : "★ Press Poster"}
                </div>
                <h3 className="font-semibold text-foreground mb-1.5">{t.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{t.body}</p>
              </figcaption>
            </motion.figure>
          );
        })}
      </motion.div>
    </section>
  );
}


function Certs() {
  return (
    <section id="certs" className="max-w-7xl mx-auto px-6 py-24 md:py-32 overflow-hidden">
      <SectionHeader kicker="07 — CERTIFICATIONS" title="Continually learning, formally and otherwise." />
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="grid sm:grid-cols-2 md:grid-cols-4 gap-3"
      >
        {certs.map((c) => (
          <motion.div variants={fadeInUp} key={c.name} className="rounded-lg border border-border p-5 bg-surface/40 hover:bg-surface transition">
            <div className="font-mono text-[10px] text-primary mb-2">{c.year}</div>
            <div className="font-semibold leading-tight">{c.name}</div>
            <div className="text-xs text-muted-foreground mt-1">{c.org}</div>
          </motion.div>
        ))}
      </motion.div>
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
        className="mt-10 rounded-xl border border-border p-6 bg-surface/40"
      >
        <div className="font-mono text-xs text-primary mb-3">EDUCATION</div>
        <div className="grid sm:grid-cols-2 gap-6">
          <div>
            <div className="font-semibold">B.Tech, Artificial Intelligence</div>
            <div className="text-sm text-muted-foreground">APJ Abdul Kalam Technological University · Nov 2021 — Apr 2025</div>
          </div>
          <div>
            <div className="font-semibold">Data Science</div>
            <div className="text-sm text-muted-foreground">Jobaaj Learnings · Nov 2024</div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

const faqs = [
  {
    question: "Who is Fayaz PM?",
    answer: "Fayaz PM is an AI specialist and cybersecurity expert from Kasaragod, Kerala, India, working in Dubai, UAE. He is AI Innovation Lead at CyberShelter, founder of the AI Shieldware safety app (live on Google Play), and holds a B.Tech in Artificial Intelligence from APJ Abdul Kalam Technological University. He has 5+ years of experience building LLM applications, RAG systems, AI agents, NLP, computer vision and AI-SOC tooling."
  },
  {
    question: "Where is Fayaz PM based?",
    answer: "Fayaz PM is from Kasaragod, Kerala, India and works out of Dubai, United Arab Emirates. He takes AI and cybersecurity projects for clients in the UAE, Qatar, the UK, India and worldwide, and can be booked for a 30-minute call at calendly.com/fayazpm4v/30min."
  },
  {
    question: "What is Fayaz PM's experience?",
    answer: "AI Innovation Lead (Cybersecurity) at CyberShelter since June 2026 and AI & Cybersecurity Specialist at CyberShelter, Dubai since September 2025; founder of AI Shieldware since October 2024; earlier AI Technician and Technical Lead at Kvartha World News, AI Developer at SJF Technology (Kerala), AI Intern at Secneural LLC (Doha, Qatar) and Data Science & ML at TECHMAGHI."
  },
  {
    question: "What services does Fayaz PM offer?",
    answer: "Fayaz PM specializes in building custom LLM applications, autonomous AI agents, advanced Retrieval-Augmented Generation (RAG) systems, and AI-driven cybersecurity solutions."
  },
  {
    question: "How can AI automation benefit my business?",
    answer: "AI automation can drastically reduce operational costs, eliminate repetitive manual tasks, provide 24/7 intelligent customer support, and uncover deep predictive insights from your enterprise data."
  },
  {
    question: "Does Fayaz PM provide AI consulting for startups?",
    answer: "Yes, Fayaz PM provides strategic AI consulting for startups and enterprises, helping them navigate the complex AI landscape, from architecture design to deploying scalable models on cloud and edge devices."
  },
  {
    question: "What is AI Shieldware?",
    answer: "AI Shieldware is a smart mobile application developed by Fayaz PM that acts as a real-time safety companion, actively alerting users against Wi-Fi traps, malicious applications, and cyber threats."
  }
];

function FAQSection() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqs.map(f => ({
      "@type": "Question",
      "name": f.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.answer
      }
    }))
  };

  return (
    <section id="faq" className="max-w-4xl mx-auto px-6 py-24 md:py-32">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <SectionHeader kicker="08 — FAQ" title="Frequently Asked Questions" />
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeInUp}
        className="mt-12"
      >
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, i) => (
            <AccordionItem key={i} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="text-left text-lg font-semibold hover:text-primary transition-colors py-4">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-4">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="max-w-7xl mx-auto px-6 py-24 md:py-32 overflow-hidden">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
        className="relative rounded-3xl border border-border bg-surface/60 p-10 md:p-16 overflow-hidden noise"
      >
        <div className="absolute -top-20 -right-20 size-80 rounded-full bg-primary/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 size-80 rounded-full bg-accent/15 blur-3xl" />
        <div className="relative">
          <div className="font-mono text-xs text-primary mb-4">09 — CONTACT</div>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight max-w-3xl text-balance">
            Got an AI or security problem worth solving? <span className="text-gradient">Let's talk.</span>
          </h2>
          <p className="mt-6 text-muted-foreground max-w-xl">
            Open to freelance, full-time, advisory and speaking. Fastest reply is via email or LinkedIn.
          </p>
          <div className="mt-10 grid sm:grid-cols-2 gap-4 max-w-2xl">
            <a href="mailto:fayazpm4v@gmail.com" className="group rounded-xl border border-border p-5 hover:border-primary transition">
              <div className="text-xs font-mono text-muted-foreground">EMAIL</div>
              <div className="mt-1 font-medium group-hover:text-primary">fayazpm4v@gmail.com</div>
            </a>
            <a href="tel:+918129269317" className="group rounded-xl border border-border p-5 hover:border-primary transition">
              <div className="text-xs font-mono text-muted-foreground">PHONE</div>
              <div className="mt-1 font-medium group-hover:text-primary">+91 81292 69317</div>
            </a>
            <a href="https://www.linkedin.com/in/fayaz-pm/" target="_blank" rel="noreferrer" className="group rounded-xl border border-border p-5 hover:border-primary transition">
              <div className="text-xs font-mono text-muted-foreground">LINKEDIN</div>
              <div className="mt-1 font-medium group-hover:text-primary">in/fayaz-pm ↗</div>
            </a>
            <a href="https://github.com/fayaf2" target="_blank" rel="noreferrer" className="group rounded-xl border border-border p-5 hover:border-primary transition">
              <div className="text-xs font-mono text-muted-foreground">GITHUB</div>
              <div className="mt-1 font-medium group-hover:text-primary">@fayaf2 ↗</div>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs font-mono text-muted-foreground">
        <div>© 2026 Fayaz PM — Built with care.</div>
        <div>Kasaragod, IN · Dubai, UAE · <span className="text-primary">●</span> available</div>
      </div>
    </footer>
  );
}

function Books() {
  return (
    <section id="books" className="py-24 relative max-w-7xl mx-auto px-6 overflow-hidden">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
        className="mb-12 md:mb-16"
      >
        <div className="font-mono text-xs text-primary mb-4">PUBLICATIONS</div>
        <h2 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">Books & Tributes</h2>
        <p className="text-muted-foreground text-lg max-w-2xl">
          My published works and reflections detailing my journey in AI and cybersecurity.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="group relative p-8 rounded-3xl bg-surface/40 border border-border hover:border-primary/50 transition-colors overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          
          <div className="relative z-10 flex flex-col h-full">
            <div className="size-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 text-primary border border-primary/20">
              <BookOpen className="w-7 h-7" />
            </div>
            
            <h3 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors text-balance uppercase tracking-tight">
              Leadership Lessons That Matter When It Counts
            </h3>
            
            <p className="text-base text-muted-foreground mb-8 flex-grow">
              Observations and reflections inspired by the leadership voice of Illyas Kooliyankal.
            </p>

            <Link 
              to="/book" 
              className="inline-flex items-center text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
            >
              View Details <span className="ml-2">→</span>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

