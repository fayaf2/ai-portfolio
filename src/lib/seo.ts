// Single source of truth for search-engine and AI-assistant (AEO / GEO) metadata.
// Keep these facts in step with the visible page content in src/routes/index.tsx.

export const SITE_URL = "https://fayazpm.com";
export const SITE_NAME = "Fayaz PM";
export const OG_IMAGE = `${SITE_URL}/fayaz-pm.png`;

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const DEFAULT_TITLE =
  "Fayaz PM | AI Specialist & Cybersecurity Expert, India & Dubai | AI Innovation Lead";
export const DEFAULT_DESCRIPTION =
  "Fayaz PM is an AI specialist and cybersecurity expert from Kasaragod, India, working in Dubai as AI Innovation Lead at CyberShelter. Founder of AI Shieldware. Builds LLM apps, RAG systems, AI agents and AI-SOC tooling.";

export const absoluteUrl = (path: string) =>
  path.startsWith("http") ? path : `${SITE_URL}${path.startsWith("/") ? "" : "/"}${path}`;

type MetaTag = NonNullable<import("react").JSX.IntrinsicElements["meta"]>;

/**
 * A JSON-LD block for a route's head().meta. TanStack Router renders
 * { "script:ld+json": {...} } as <script type="application/ld+json">, but its
 * meta type doesn't declare that key, hence the cast.
 */
export const ldJson = (data: Record<string, unknown>) =>
  ({ "script:ld+json": data }) as unknown as MetaTag;

/** "Oct 12, 2025" -> "2025-10-12" (falls back to the input if it can't be parsed). */
export function toIsoDate(date: string) {
  const d = new Date(`${date} 12:00 UTC`);
  return Number.isNaN(d.getTime()) ? date : d.toISOString().slice(0, 10);
}

export const personSchema = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Fayaz PM",
  alternateName: ["Fayaz P M", "Fayaz"],
  url: `${SITE_URL}/`,
  image: OG_IMAGE,
  jobTitle: "AI Innovation Lead, Cybersecurity",
  description:
    "Fayaz PM is an AI specialist and cybersecurity expert from Kasaragod, Kerala, India, working in Dubai, UAE. AI Innovation Lead at CyberShelter, founder of the AI Shieldware safety app, with 5+ years building LLM applications, RAG systems, AI agents, NLP, computer vision and AI-SOC tooling.",
  worksFor: { "@type": "Organization", name: "CyberShelter" },
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "APJ Abdul Kalam Technological University",
  },
  hasCredential: [
    { "@type": "EducationalOccupationalCredential", credentialCategory: "degree", name: "B.Tech, Artificial Intelligence" },
  ],
  homeLocation: {
    "@type": "Place",
    name: "Kasaragod, Kerala, India",
    address: { "@type": "PostalAddress", addressLocality: "Kasaragod", addressRegion: "Kerala", addressCountry: "IN" },
  },
  workLocation: {
    "@type": "Place",
    name: "Dubai, United Arab Emirates",
    address: { "@type": "PostalAddress", addressLocality: "Dubai", addressCountry: "AE" },
  },
  nationality: { "@type": "Country", name: "India" },
  email: "mailto:fayazpm4v@gmail.com",
  knowsAbout: [
    "Artificial Intelligence",
    "Large Language Models",
    "Generative AI",
    "Retrieval-Augmented Generation (RAG)",
    "AI Agents",
    "AI Automation",
    "Natural Language Processing",
    "Computer Vision",
    "Object Detection (YOLO)",
    "Machine Learning",
    "Cybersecurity",
    "AI Security",
    "AI-powered Security Operations (AI SOC)",
    "Identity and Access Management",
    "Cloud Security",
    "Ethical Hacking",
    "Python",
    "LangChain",
  ],
  sameAs: [
    "https://www.linkedin.com/in/fayaz-pm/",
    "https://github.com/fayaf2",
    "https://calendly.com/fayazpm4v/30min",
  ],
};

export const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: SITE_NAME,
  description: DEFAULT_DESCRIPTION,
  inLanguage: "en",
  publisher: { "@id": PERSON_ID },
  about: { "@id": PERSON_ID },
};

export const aiShieldwareSchema = {
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#ai-shieldware`,
  name: "AI Shieldware",
  applicationCategory: "SecurityApplication",
  operatingSystem: "Android",
  description:
    "AI-powered emergency and safety assistant for Android: real-time alerts about Wi-Fi traps, malicious apps and cyber threats, voice commands and object detection.",
  url: "https://play.google.com/store/apps/details?id=aishieldware.app",
  author: { "@id": PERSON_ID },
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

/** JSON-LD graph for the whole site, rendered once in the root shell. */
export const siteGraph = {
  "@context": "https://schema.org",
  "@graph": [personSchema, websiteSchema, aiShieldwareSchema],
};

/** Common Open Graph / Twitter tags for a page. */
export function socialMeta(opts: {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: string;
}) {
  const url = absoluteUrl(opts.path);
  const image = absoluteUrl(opts.image ?? OG_IMAGE);
  return [
    { title: opts.title },
    { name: "description", content: opts.description },
    { property: "og:title", content: opts.title },
    { property: "og:description", content: opts.description },
    { property: "og:url", content: url },
    { property: "og:type", content: opts.type ?? "website" },
    { property: "og:image", content: image },
    { name: "twitter:title", content: opts.title },
    { name: "twitter:description", content: opts.description },
    { name: "twitter:image", content: image },
  ];
}
