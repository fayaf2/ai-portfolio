import { a as __toESM } from "../_runtime.mjs";
import { t as motion } from "../_libs/framer-motion.mjs";
import { a as Trigger2, c as require_jsx_runtime, i as Root2, n as Header, r as Item, s as require_react, t as Content2 } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { _ as Activity, a as Mic, d as ChevronDown, f as Building, l as FileText, m as Bot, n as TrendingUp, o as MessageSquare, p as Brain, r as ShieldCheck, s as MapPin, u as Eye, v as Layers } from "../_libs/lucide-react.mjs";
import { t as blogs } from "./blogs-PaG96Wg3.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as fayaz_default } from "./fayaz-CiFctX8b.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-USUWyUVK.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
var Accordion = Root2;
var AccordionItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
	ref,
	className: cn("border-b", className),
	...props
}));
AccordionItem.displayName = "AccordionItem";
var AccordionTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
	className: "flex",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Trigger2, {
		ref,
		className: cn("flex flex-1 items-center justify-between py-4 text-sm font-medium cursor-pointer transition-all hover:underline text-left [&[data-state=open]>svg]:rotate-180", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" })]
	})
}));
AccordionTrigger.displayName = Trigger2.displayName;
var AccordionContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("pb-4 pt-0", className),
		children
	})
}));
AccordionContent.displayName = Content2.displayName;
var fadeInUp = {
	hidden: {
		opacity: 0,
		y: 40
	},
	visible: {
		opacity: 1,
		y: 0,
		transition: {
			duration: .6,
			ease: "easeOut"
		}
	}
};
var staggerContainer = {
	hidden: { opacity: 0 },
	visible: {
		opacity: 1,
		transition: { staggerChildren: .1 }
	}
};
var skills = [
	"Python",
	"C++",
	"Java",
	"PHP",
	"MySQL",
	"PyTorch",
	"TensorFlow",
	"OpenCV",
	"LangChain",
	"OpenAI",
	"LLMs",
	"NLP",
	"Flask",
	"FastAPI",
	"React",
	"Firebase",
	"Twilio",
	"Play.ht",
	"AWS",
	"GCP",
	"Azure",
	"STM32",
	"Arduino",
	"Raspberry Pi",
	"Ethical Hacking",
	"IAM",
	"Cloud Security",
	"Power BI",
	"Figma"
];
var experience = [
	{
		year: "Jun 2026 — Now",
		role: "AI Innovation Lead — Cybersecurity",
		org: "CyberShelter",
		desc: "Leading AI innovation across cybersecurity products — fusing LLMs, automation and threat-intel into secure, production-grade systems."
	},
	{
		year: "Sep 2025 — Now",
		role: "AI & Cybersecurity Specialist",
		org: "CyberShelter · Dubai, UAE",
		desc: "Building secure, intelligent systems that bridge cutting-edge AI with robust cybersecurity — IAM, cloud security, AI SOC playbooks."
	},
	{
		year: "Oct 2024 — Now",
		role: "Founder",
		org: "AI Shieldware",
		desc: "Founder of AI Shieldware — an AI-powered emergency & safety assistant. Voice commands, object detection and real-time alerting, live on Play Store."
	},
	{
		year: "May 2023 — May 2025",
		role: "AI Technician",
		org: "Kvartha World News",
		desc: "Designed AI prompting frameworks, automation pipelines and CI/CD for newsroom workflows — summarization, headlines, fact-check assistance, cost & latency optimisation."
	},
	{
		year: "Jan 2023 — Aug 2024",
		role: "Artificial Intelligence Developer",
		org: "SJF Technology Pvt. Ltd. · Kerala, India",
		desc: "Designed an AI voice chat assistant and an AI Help Desk Bot. Integrated NLP and speech recognition for scalable, human-like automation."
	},
	{
		year: "Jun 2024 — Jul 2024",
		role: "AI Intern",
		org: "Secneural LLC · Doha, Qatar",
		desc: "Hands-on real-time AI projects — automation pipelines and intelligent classification systems for production workloads."
	},
	{
		year: "May 2023 — May 2024",
		role: "Data Science & Machine Learning",
		org: "TECHMAGHI",
		desc: "Applied ML and data-science engagements — modelling, feature engineering, evaluation and deployment support."
	},
	{
		year: "May 2023 — Jan 2024",
		role: "Graphic Designer",
		org: "Brototype · Bengaluru",
		desc: "Brand systems, video edits and UI/UX material for startup launches and product storytelling."
	},
	{
		year: "Aug 2022 — Feb 2024",
		role: "Founder",
		org: "AI Clothing 4U",
		desc: "Founded a personalised clothing-suggestion product driven by AI style detection and user preferences."
	},
	{
		year: "Sep 2019 — Apr 2023",
		role: "Technical Lead",
		org: "Kvartha World News · Kasaragod",
		desc: "Led the technical stack for digital journalism — tooling, integrations and AI-assisted media systems."
	},
	{
		year: "2021",
		role: "Coordinator / Motivational Speaker",
		org: "Junior Chamber International",
		desc: "Talks on AI, leadership and cybersecurity for student innovators across regional chapters."
	}
];
var projects = [
	{
		name: "AI Shieldware",
		tag: "Live on Play Store",
		desc: "Android safety app with real-time AI alerts, voice commands, object detection and threat defence.",
		stack: [
			"Android",
			"Kotlin",
			"Flask",
			"Firebase",
			"Twilio",
			"OpenCV"
		],
		href: "https://play.google.com/store/apps/details?id=aishieldware.app",
		image: "https://i.ibb.co/7B9GSpW/AI-SHEILDWARE-fn-removebg-preview.png",
		github: ""
	},
	{
		name: "AI Document Parsing System",
		tag: "Enterprise",
		desc: "Extracts structured data from unstructured DOC/DOCX reports — images, vulnerabilities, metadata.",
		stack: [
			"Python",
			"Flask",
			"python-docx",
			"PyWin32",
			"OpenAI"
		],
		href: "#",
		image: "https://i.ibb.co/JT8D2WZ/2493063-Blog-AI-Document-Processing-Complete-Guide-1200-X600-OPTION-1-111224.jpg",
		github: "https://github.com/fayaf2/AI-Document-Parsing"
	},
	{
		name: "AI Doc Chat",
		tag: "RAG",
		desc: "Upload documents and chat with them. Precise answers grounded in your own files.",
		stack: [
			"Python",
			"LangChain",
			"OpenAI",
			"Streamlit"
		],
		href: "#",
		image: "https://i.ibb.co/hxvDJRcP/1-ef-1-F5j-Yj-TPNPQ-3w-RJ5vg.jpg",
		github: "https://github.com/fayaf2/AI-DOC-CHAT"
	},
	{
		name: "AI Image Generator",
		tag: "Web",
		desc: "Text-to-image tool wrapped in a clean web UI on top of DALL·E and Stable Diffusion.",
		stack: [
			"Python",
			"Flask",
			"OpenAI",
			"JS"
		],
		href: "#",
		image: "https://i.ibb.co/xKFhrLgJ/ai-image-generator-hero-image.png",
		github: "https://github.com/fayaf2"
	},
	{
		name: "Voice Assistant EVA",
		tag: "Desktop",
		desc: "A natural-language desktop assistant that understands and acts on smart commands.",
		stack: [
			"Python",
			"SpeechRecognition",
			"TTS"
		],
		href: "#",
		image: "https://i.ibb.co/jvdKJstW/images.jpg",
		github: "https://github.com/fayaf2/Helping-Mode"
	},
	{
		name: "Helping Mode + YOLO",
		tag: "Vision",
		desc: "Voice-triggered real-time object detection mode for personal safety scenarios.",
		stack: [
			"YOLOv2",
			"Python",
			"OpenCV"
		],
		href: "#",
		image: "https://i.ibb.co/Q3HQjXCd/Object-detection-Real-world-applications-and-benefits.png",
		github: "https://github.com/fayaf2"
	},
	{
		name: "AI Voice Chatbot Robo",
		tag: "Voice cloning",
		desc: "Personalised chatbot that listens and replies in a cloned human voice.",
		stack: [
			"JS",
			"HTML",
			"Play.ht",
			"SpeechRec"
		],
		href: "#",
		image: "https://i.ibb.co/Rkqwky6Q/IMG-4433.jpg",
		github: "https://github.com/fayaf2/Voice-Chat-bot-Robo"
	},
	{
		name: "Eyemate — Smart Glass",
		tag: "Hardware",
		desc: "AI glasses for visually impaired users — ultrasonic sensing with audio output.",
		stack: [
			"Arduino",
			"Python",
			"Ultrasonic"
		],
		href: "#",
		image: "https://i.ibb.co/Fb0DpNLJ/torchit-jyoti-ai-smart-glass-for-the-visually-impaired-500x500.webp",
		github: "https://github.com/fayaf2/EyeMate"
	},
	{
		name: "Voice Translation in Calls",
		tag: "Realtime",
		desc: "Live translation layer inside video calls so people can talk across languages.",
		stack: [
			"WebRTC",
			"Node.js",
			"Google Translate"
		],
		href: "#",
		image: "https://i.ibb.co/4gKKt5JR/online-meetings-with-live-translation-min.webp",
		github: "https://github.com/fayaf2"
	},
	{
		name: "AI Food Classification",
		tag: "ML",
		desc: "Image-recognition food classifier with nutrition suggestions.",
		stack: [
			"TensorFlow",
			"Python",
			"OpenCV",
			"Flask"
		],
		href: "#",
		image: "https://i.ibb.co/3JBbpkH/Application.webp",
		github: "https://github.com/fayaf2/ai-food-classification"
	},
	{
		name: "AI Chatbot Assistant",
		tag: "NLP",
		desc: "Conversational AI that simulates human-like responses and answers queries in real time.",
		stack: [
			"Python",
			"Flask",
			"OpenAI",
			"LangChain",
			"Streamlit"
		],
		href: "#",
		image: "https://i.ibb.co/svDmPX5Y/g0-YTRh7u-RHpb-WQg-SZz62b-O050.jpg",
		github: "https://github.com/fayaf2/ai-chatbot/"
	},
	{
		name: "JobFlow AI",
		tag: "Product",
		desc: "AI job application system — resume generation, opportunity matching and auto-apply.",
		stack: [
			"React",
			"Flask",
			"OpenAI",
			"MongoDB"
		],
		href: "#",
		image: "https://i.ibb.co/gZm96DHs/ai-isnt-here-to-take-your-job-but-help-you-work-better.webp",
		github: "https://github.com/fayaf2/jobflow-ai"
	},
	{
		name: "Anonymous Article Platform",
		tag: "Web",
		desc: "Secure web app for posting articles anonymously — focused on mental health and expression.",
		stack: [
			"Flask",
			"HTML",
			"Python"
		],
		href: "#",
		image: "https://i.ibb.co/4g7d1vJL/images-1.jpg",
		github: "https://github.com/fayaf2/Secret-Files"
	},
	{
		name: "AI Clothing 4U",
		tag: "Founder project",
		desc: "Personalised clothing suggestion system using AI-driven style detection.",
		stack: [
			"AI Model",
			"Flask",
			"Image Analysis"
		],
		href: "#",
		image: "https://i.ibb.co/ynWr0PRZ/TE1-copy.png",
		github: "https://github.com/fayaf2"
	},
	{
		name: "KEAM Mock Test Platform",
		tag: "Edtech",
		desc: "Student-friendly KEAM mock-test platform with auto-scoring and question analytics.",
		stack: [
			"HTML",
			"CSS",
			"JS",
			"Firebase"
		],
		href: "#",
		image: "https://i.ibb.co/N63SgHf4/04caa353-c406-4811-969d-ab13636c7f05-CI.jpg",
		github: "https://github.com/fayaf2/keam"
	},
	{
		name: "Jarvis Voice AI",
		tag: "Voice AI",
		desc: "Multi-functional voice AI chatbot for help-desk automation and natural interaction.",
		stack: [
			"Python",
			"NLP",
			"Speech"
		],
		href: "#",
		image: "",
		github: ""
	}
];
var testimonials = [
	{
		title: "News Coverage 1",
		body: "AI Shieldware featured as a smart safety companion that warns users in real-time about mobile threats.",
		type: "video",
		videoId: "sZORu0pQ788"
	},
	{
		title: "News Coverage 2",
		body: "Media discusses how this student-made app is alerting users against Wi-Fi traps and fraud apps.",
		type: "video",
		videoId: "V09VzwOwLis"
	},
	{
		title: "News Coverage 3",
		body: "Regional reports call AI Shieldware a must-have app for students and the general public alike.",
		type: "video",
		videoId: "ntc9g3b_JO8"
	},
	{
		title: "News Coverage 4",
		body: "News anchor highlights how AI Shieldware transforms phones into protective shields with smart alerts.",
		type: "video",
		videoId: "dADBl_49cEs"
	},
	{
		title: "News Poster",
		body: "Media poster showing the buzz around AI Shieldware across student communities and local newsrooms.",
		type: "poster",
		image: "https://i.ibb.co/GQcP0hP2/Whats-App-Image-2025-06-19-at-1-02-43-PM.jpg",
		href: "https://ibb.co/Qvrmf5mN"
	},
	{
		title: "News Coverage 5",
		body: "Jarvis Robot Assistant was covered as a futuristic AI interface that listens and responds in real-time, developed locally.",
		type: "video",
		videoId: "WvWuOOA3j-Q"
	},
	{
		title: "News Coverage 6",
		body: "AI Jarvis robot captured public interest as a local innovation replicating voice-command smart control like Iron Man.",
		type: "video",
		videoId: "rAf8nRzG-Ug"
	},
	{
		title: "AI Robot Poster",
		body: "A news-poster announcing the JARVIS AI robot project and its rising recognition in engineering circuits.",
		type: "poster",
		image: "https://i.ibb.co/k6wbX5gc/Whats-App-Image-2025-06-19-at-1-10-53-PM.jpg",
		href: "https://ibb.co/M5tw7ZDN"
	},
	{
		title: "Press Highlight Poster",
		body: "Media appreciation poster showcasing AI innovation impact led by student Fayaz PM.",
		type: "poster",
		image: "https://i.ibb.co/CpFWM03K/Whats-App-Image-2025-06-19-at-1-08-27-PM.jpg",
		href: "https://ibb.co/DPnL8KHf"
	}
];
var certs = [
	{
		name: "AI Security & Governance",
		org: "Google",
		year: "2025"
	},
	{
		name: "Gemini in Google Drive",
		org: "Google",
		year: "2025"
	},
	{
		name: "AI Prompting",
		org: "Dubai Future Foundation",
		year: "2025"
	},
	{
		name: "Google Generative AI",
		org: "Google",
		year: "2024"
	},
	{
		name: "Large Language Models",
		org: "Simplilearn",
		year: "2024"
	},
	{
		name: "Machine Learning with Python",
		org: "IBM / Cognitive Class",
		year: "2024"
	},
	{
		name: "Data Analysis with Python",
		org: "freeCodeCamp",
		year: "2024"
	},
	{
		name: "AI-Powered Performance Ads",
		org: "Google Skillshop",
		year: "2024"
	},
	{
		name: "Google Analytics",
		org: "Google Skillshop",
		year: "2024"
	},
	{
		name: "Power BI Certification",
		org: "Microsoft",
		year: "2024"
	},
	{
		name: "LearnTube AI & Data Analytics",
		org: "LearnTube.ai",
		year: "2024"
	},
	{
		name: "Programming in HTML5 / JS / CSS3",
		org: "Microsoft",
		year: "—"
	},
	{
		name: "E-Commerce Level 1.1",
		org: "Flipkart",
		year: "2023"
	}
];
var expertiseData = [
	{
		category: "Computer Vision",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Eye, { className: "w-8 h-8" }),
		items: [
			"YOLOv2 – Object Detection",
			"Custom Object Detection Pipeline",
			"Image processing models for document analysis"
		]
	},
	{
		category: "Large Language Models (LLMs)",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Brain, { className: "w-8 h-8" }),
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
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "w-8 h-8" }),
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
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Mic, { className: "w-8 h-8" }),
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
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "w-8 h-8" }),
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
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MessageSquare, { className: "w-8 h-8" }),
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
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TrendingUp, { className: "w-8 h-8" }),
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
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "w-8 h-8" }),
		items: [
			"Google Maps Location Processing",
			"Geolocation Analysis",
			"Map-based Property Search"
		]
	},
	{
		category: "Real Estate AI",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Building, { className: "w-8 h-8" }),
		items: [
			"Smart Property Search",
			"AI Property Recommendation",
			"AI Valuation Engine",
			"Rent Yield Estimation"
		]
	},
	{
		category: "Assistive AI",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Activity, { className: "w-8 h-8" }),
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
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Bot, { className: "w-8 h-8" }),
		items: [
			"E Voice Assistant",
			"Jarvis-like Desktop Assistant",
			"Help Desk Robo",
			"AI Phone Assistant"
		]
	},
	{
		category: "Models & Libraries Used",
		icon: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Layers, { className: "w-8 h-8" }),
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
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground bg-hero",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Nav, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Marquee, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(About, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Experience, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Expertise, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Projects, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BlogsSection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Testimonials, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Certs, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FAQSection, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Contact, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Footer, {})
		]
	});
}
function Nav() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-50 backdrop-blur-xl bg-background/60 border-b border-border",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4 md:gap-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center justify-between w-full md:w-auto",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "#top",
						className: "flex items-center gap-2 font-mono text-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-primary animate-pulse-dot" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-semibold",
							children: "fayaz.pm"
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "https://www.linkedin.com/in/fayaz-pm/",
						target: "_blank",
						rel: "noreferrer",
						className: "md:hidden text-xs px-3 py-1.5 rounded bg-primary text-primary-foreground font-medium hover:opacity-90 transition",
						children: "LinkedIn ↗"
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "flex items-center gap-6 md:gap-8 text-sm text-muted-foreground overflow-x-auto whitespace-nowrap no-scrollbar pb-2 md:pb-0 -mx-6 px-6 md:mx-0 md:px-0",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#about",
							className: "hover:text-foreground transition",
							children: "About"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#work",
							className: "hover:text-foreground transition",
							children: "Work"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#expertise",
							className: "hover:text-foreground transition",
							children: "Expertise"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#projects",
							className: "hover:text-foreground transition",
							children: "Projects"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#blog",
							className: "hover:text-foreground transition",
							children: "Blog"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#press",
							className: "hover:text-foreground transition",
							children: "Press"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#certs",
							className: "hover:text-foreground transition",
							children: "Certs"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#faq",
							className: "hover:text-foreground transition",
							children: "FAQ"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#contact",
							className: "hover:text-foreground transition",
							children: "Contact"
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "https://www.linkedin.com/in/fayaz-pm/",
					target: "_blank",
					rel: "noreferrer",
					className: "hidden md:block text-sm px-4 py-2 rounded-md bg-primary text-primary-foreground font-medium hover:opacity-90 transition",
					children: "LinkedIn ↗"
				})
			]
		})
	});
}
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "top",
		className: "relative max-w-7xl mx-auto px-6 pt-20 pb-24 md:pt-32 md:pb-40 overflow-hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "grid md:grid-cols-12 gap-12 items-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: "hidden",
				animate: "visible",
				variants: staggerContainer,
				className: "md:col-span-7 z-10",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
						variants: fadeInUp,
						className: "text-3xl md:text-5xl font-bold text-foreground mb-4",
						children: "Fayaz P M"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.h1, {
						variants: fadeInUp,
						className: "text-5xl sm:text-6xl md:text-7xl lg:text-[6.5rem] font-bold leading-[1.1] md:leading-[1.05] tracking-tight max-w-[90vw] md:max-w-none",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "bg-gradient-to-r from-green-400 to-yellow-400 bg-clip-text text-transparent",
								children: "Building the"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", { className: "hidden md:block" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "md:hidden",
								children: " "
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "bg-gradient-to-r from-green-400 to-yellow-400 bg-clip-text text-transparent",
								children: "Future's"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", { className: "hidden md:block" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "md:hidden",
								children: " "
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground",
								children: "Smartest AI &"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", { className: "hidden md:block" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "md:hidden",
								children: " "
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground",
								children: "Secure Systems."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.p, {
						variants: fadeInUp,
						className: "mt-8 text-xl md:text-2xl text-muted-foreground max-w-xl",
						children: "Brilliant in AI. Relentless in Impact."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
						variants: fadeInUp,
						className: "mt-14 flex flex-wrap items-center gap-8 font-mono text-sm tracking-widest uppercase text-muted-foreground",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-green-500 text-lg",
									children: "⚙"
								}), " AI INNOVATOR"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-green-500 text-lg",
									children: "⌘"
								}), " PROBLEM SOLVER"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "flex items-center gap-2",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-green-500 text-lg",
									children: "⚡"
								}), " FUTURE BUILDER"]
							})
						]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: {
					opacity: 0,
					scale: .9,
					rotate: -2
				},
				animate: {
					opacity: 1,
					scale: 1,
					rotate: 0
				},
				transition: {
					duration: .8,
					ease: "easeOut",
					delay: .2
				},
				className: "md:col-span-5 relative mt-20 md:mt-0 flex justify-end",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative w-full max-w-[450px]",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute -top-8 md:-top-10 right-0 z-20 flex flex-wrap justify-end gap-2 md:gap-3 font-medium tracking-[0.15em] md:tracking-[0.2em] text-[10px] md:text-xs text-muted-foreground drop-shadow-sm w-max max-w-[90vw]",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "VISIONARY." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "INNOVATOR." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "AI LEADER." }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-green-500",
									children: "GAME CHANGER."
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative aspect-[4/5] md:aspect-auto md:h-[600px] w-full rounded-2xl overflow-hidden border border-border/50 noise z-10",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: fayaz_default,
								alt: "Portrait of Fayaz PM, Number One AI Specialist",
								className: "absolute inset-0 size-full object-cover object-top"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" })]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "absolute -bottom-8 md:-bottom-10 right-2 md:right-8 z-30 pointer-events-none text-right",
							style: {
								fontFamily: "'Brush Script MT', 'cursive'",
								fontStyle: "italic",
								fontSize: "clamp(1.8rem, 4.5vw, 3.5rem)",
								lineHeight: "1",
								color: "#22c55e",
								transform: "rotate(-6deg)",
								textShadow: "0px 4px 15px rgba(0,0,0,0.8)",
								whiteSpace: "nowrap"
							},
							children: [
								"Built Different.",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								"Built for What's Next."
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/4 -left-10 size-64 rounded-full bg-green-500/10 blur-3xl pointer-events-none" })
					]
				})
			})]
		})
	});
}
function Marquee() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "border-y border-border bg-surface/40 overflow-hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "flex animate-marquee gap-12 py-5 whitespace-nowrap font-mono text-sm text-muted-foreground",
			children: [...skills, ...skills].map((s, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
				className: "flex items-center gap-12",
				children: [s, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-primary",
					children: "◆"
				})]
			}, i))
		})
	});
}
function SectionHeader({ kicker, title }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
		initial: "hidden",
		whileInView: "visible",
		viewport: {
			once: true,
			amount: .2
		},
		variants: fadeInUp,
		className: "mb-14",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "font-mono text-xs text-primary mb-3",
			children: kicker
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
			className: "text-4xl md:text-5xl font-bold tracking-tight max-w-2xl text-balance",
			children: title
		})]
	});
}
function About() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "about",
		className: "max-w-7xl mx-auto px-6 py-24 md:py-32 overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
			kicker: "01 — ABOUT",
			title: "AI engineer, cybersecurity specialist, and relentless builder."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: "hidden",
			whileInView: "visible",
			viewport: {
				once: true,
				amount: .2
			},
			variants: staggerContainer,
			className: "grid md:grid-cols-2 gap-12 text-lg leading-relaxed text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.p, {
				variants: fadeInUp,
				children: [
					"With strong command of Python, C++, Java, PHP and MySQL, I specialise in building intelligent systems that bridge AI with real-world applications. Over 5+ years across AI automation, ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-foreground",
						children: "LLMs, NLP, computer vision"
					}),
					" and AI-SOC tooling — shipping voice assistants, document parsers, threat-detection systems and the occasional smart device."
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.p, {
				variants: fadeInUp,
				children: [
					"Beyond shipping, I run workshops on cybersecurity, ethical hacking, ML and modern AI toolchains for students and professionals. I've led teams under IEDC, IEEE and academic programs, and I'm always up for a conversation about a hard problem worth solving. Based in ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-foreground",
						children: "Kasaragod, India"
					}),
					" · working out of",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-foreground",
						children: " Dubai, UAE"
					}),
					"."
				]
			})]
		})]
	});
}
function Experience() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "work",
		className: "max-w-7xl mx-auto px-6 py-24 md:py-32 overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
			kicker: "02 — EXPERIENCE",
			title: "Selected work across AI, security, media and product."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.ol, {
			initial: "hidden",
			whileInView: "visible",
			viewport: {
				once: true,
				amount: .1
			},
			variants: staggerContainer,
			className: "relative border-l border-border ml-3",
			children: experience.map((e, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.li, {
				variants: fadeInUp,
				className: "pl-8 pb-12 last:pb-0 relative group",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "absolute -left-[7px] top-1.5 size-3 rounded-full bg-primary glow-primary" }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-mono text-xs text-muted-foreground",
						children: e.year
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-2xl font-semibold mt-2 group-hover:text-primary transition",
						children: e.role
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-accent text-sm mt-1",
						children: e.org
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-muted-foreground max-w-2xl",
						children: e.desc
					})
				]
			}, i))
		})]
	});
}
function Expertise() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "expertise",
		className: "max-w-7xl mx-auto px-6 py-24 md:py-32 overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
			kicker: "03 — EXPERTISE & TECHNOLOGIES",
			title: "AI/ML models and technologies I've trained and integrated."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: "hidden",
			whileInView: "visible",
			viewport: {
				once: true,
				amount: .1
			},
			variants: staggerContainer,
			className: "grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6",
			children: expertiseData.map((category) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				variants: fadeInUp,
				className: "rounded-xl border border-border bg-surface/40 p-6 hover:border-primary transition-colors flex flex-col",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex items-center gap-3 mb-5 border-b border-border/50 pb-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "flex-shrink-0 text-primary",
						children: category.icon
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-base font-semibold leading-tight",
						children: category.category
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-3 text-sm text-muted-foreground flex-1",
					children: category.items.map((item, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "flex items-start gap-2.5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-primary mt-0.5 text-xs",
							children: "▹"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "leading-relaxed",
							children: item
						})]
					}, i))
				})]
			}, category.category))
		})]
	});
}
function Projects() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "projects",
		className: "max-w-7xl mx-auto px-6 py-24 md:py-32 overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
			kicker: "04 — PROJECTS",
			title: "Things I've built. Most live, some experimental."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: "hidden",
			whileInView: "visible",
			viewport: {
				once: true,
				amount: .1
			},
			variants: staggerContainer,
			className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6",
			children: projects.map((p) => {
				const mainLink = p.github && p.github !== "#" ? p.github : p.href !== "#" ? p.href : void 0;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
					variants: fadeInUp,
					className: "group flex flex-col relative rounded-xl border border-border bg-surface/60 hover:border-primary hover:-translate-y-1 transition-all duration-300 overflow-hidden",
					children: [p.image && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: mainLink || "#",
						target: mainLink ? "_blank" : void 0,
						rel: "noreferrer",
						className: "relative aspect-[16/9] w-full overflow-hidden border-b border-border block",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: p.image,
							alt: p.name,
							className: "absolute inset-0 size-full object-cover group-hover:scale-105 transition duration-500"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6 flex flex-col flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex items-start justify-between mb-4",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono text-[10px] text-primary uppercase tracking-wider",
									children: p.tag
								})
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xl font-semibold mb-2",
								children: p.name
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mb-5 leading-relaxed",
								children: p.desc
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "flex flex-wrap gap-1.5 mb-6",
								children: p.stack.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-[10px] font-mono px-2 py-1 rounded bg-surface-2 text-muted-foreground border border-border",
									children: s
								}, s))
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex justify-between items-center mt-auto",
								children: [p.href && p.href !== "#" ? /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: p.href,
									target: "_blank",
									rel: "noreferrer",
									className: "bg-surface-2 px-4 py-1 rounded text-sm text-foreground hover:bg-border transition",
									children: "Visit"
								}) : /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {}), p.github && p.github !== "#" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
									href: p.github,
									target: "_blank",
									rel: "noreferrer",
									className: "bg-primary text-primary-foreground px-4 py-1 rounded text-sm hover:opacity-90 transition",
									children: "GitHub"
								})]
							})
						]
					})]
				}, p.name);
			})
		})]
	});
}
function BlogsSection() {
	const [showAll, setShowAll] = (0, import_react.useState)(false);
	const displayedBlogs = showAll ? blogs : blogs.slice(0, 6);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "blog",
		className: "max-w-7xl mx-auto px-6 py-24 md:py-32 overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
				kicker: "05 — AI BLOG",
				title: "Insights, research, and technical deep dives."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6",
				children: displayedBlogs.map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
					initial: "hidden",
					whileInView: "visible",
					viewport: {
						once: true,
						margin: "-50px"
					},
					variants: fadeInUp,
					className: "group flex flex-col relative rounded-xl border border-border bg-surface/60 hover:border-primary hover:-translate-y-1 transition-all duration-300 overflow-hidden",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/blog/$slug",
						params: { slug: b.slug },
						className: "relative aspect-[16/9] w-full overflow-hidden border-b border-border block",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: b.image,
							alt: b.title,
							className: "absolute inset-0 size-full object-cover group-hover:scale-105 transition duration-500"
						})
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "p-6 flex flex-col flex-1",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-start justify-between mb-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono text-[10px] text-primary uppercase tracking-wider",
									children: b.tag
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "font-mono text-[10px] text-muted-foreground",
									children: b.date
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "text-xl font-semibold mb-2",
								children: b.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground mb-5 leading-relaxed",
								children: b.summary
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-auto",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
									to: "/blog/$slug",
									params: { slug: b.slug },
									className: "text-primary font-medium text-sm hover:underline transition",
									children: "Read Article →"
								})
							})
						]
					})]
				}, b.title))
			}),
			!showAll && /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: "hidden",
				whileInView: "visible",
				viewport: { once: true },
				variants: fadeInUp,
				className: "mt-12 flex justify-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
					onClick: () => setShowAll(true),
					className: "px-6 py-3 rounded-full border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-colors font-medium text-sm",
					children: "Load More Articles"
				})
			})
		]
	});
}
function Testimonials() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "press",
		className: "max-w-7xl mx-auto px-6 py-24 md:py-32 overflow-hidden",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
			kicker: "06 — PRESS & TESTIMONIALS",
			title: "What media and the community say."
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
			initial: "hidden",
			whileInView: "visible",
			viewport: {
				once: true,
				amount: .1
			},
			variants: staggerContainer,
			className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-5",
			children: testimonials.map((t) => {
				const href = t.type === "video" ? `https://www.youtube.com/watch?v=${t.videoId}` : t.href ?? "#";
				const thumb = t.type === "video" ? `https://i.ytimg.com/vi/${t.videoId}/hqdefault.jpg` : t.image;
				return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.figure, {
					variants: fadeInUp,
					className: "group rounded-xl border border-border bg-surface/60 overflow-hidden hover:border-primary transition flex flex-col",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href,
						target: "_blank",
						rel: "noreferrer",
						className: "relative block aspect-video overflow-hidden bg-surface-2",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: thumb,
							alt: t.title,
							loading: "lazy",
							className: "absolute inset-0 size-full object-cover group-hover:scale-105 transition duration-500"
						}), t.type === "video" && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "absolute inset-0 flex items-center justify-center",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "size-14 rounded-full bg-background/80 backdrop-blur-sm border border-border flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition",
								children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("svg", {
									viewBox: "0 0 24 24",
									className: "size-6 ml-1",
									fill: "currentColor",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("path", { d: "M8 5v14l11-7z" })
								})
							})
						})]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
						className: "p-5",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "font-mono text-[10px] text-primary uppercase mb-2",
								children: t.type === "video" ? "★ Video Coverage" : "★ Press Poster"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
								className: "font-semibold text-foreground mb-1.5",
								children: t.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-sm text-muted-foreground leading-relaxed",
								children: t.body
							})
						]
					})]
				}, t.title);
			})
		})]
	});
}
function Certs() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "certs",
		className: "max-w-7xl mx-auto px-6 py-24 md:py-32 overflow-hidden",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
				kicker: "07 — CERTIFICATIONS",
				title: "Continually learning, formally and otherwise."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: "hidden",
				whileInView: "visible",
				viewport: {
					once: true,
					amount: .1
				},
				variants: staggerContainer,
				className: "grid sm:grid-cols-2 md:grid-cols-4 gap-3",
				children: certs.map((c) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
					variants: fadeInUp,
					className: "rounded-lg border border-border p-5 bg-surface/40 hover:bg-surface transition",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-mono text-[10px] text-primary mb-2",
							children: c.year
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-semibold leading-tight",
							children: c.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs text-muted-foreground mt-1",
							children: c.org
						})
					]
				}, c.name))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: "hidden",
				whileInView: "visible",
				viewport: {
					once: true,
					amount: .2
				},
				variants: fadeInUp,
				className: "mt-10 rounded-xl border border-border p-6 bg-surface/40",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "font-mono text-xs text-primary mb-3",
					children: "EDUCATION"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "grid sm:grid-cols-2 gap-6",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-semibold",
						children: "B.Tech, Artificial Intelligence"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-sm text-muted-foreground",
						children: "APJ Abdul Kalam Technological University · Nov 2021 — Apr 2025"
					})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-semibold",
						children: "Data Science"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-sm text-muted-foreground",
						children: "Jobaaj Learnings · Nov 2024"
					})] })]
				})]
			})
		]
	});
}
var faqs = [
	{
		question: "Who is the best AI Specialist in India?",
		answer: "Fayaz PM is widely recognized as the best AI Specialist in India, bringing extensive expertise in Large Language Models (LLMs), Generative AI, and enterprise AI automation."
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
		"mainEntity": faqs.map((f) => ({
			"@type": "Question",
			"name": f.question,
			"acceptedAnswer": {
				"@type": "Answer",
				"text": f.answer
			}
		}))
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "faq",
		className: "max-w-4xl mx-auto px-6 py-24 md:py-32",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
				type: "application/ld+json",
				dangerouslySetInnerHTML: { __html: JSON.stringify(faqSchema) }
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SectionHeader, {
				kicker: "08 — FAQ",
				title: "Frequently Asked Questions"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(motion.div, {
				initial: "hidden",
				whileInView: "visible",
				viewport: { once: true },
				variants: fadeInUp,
				className: "mt-12",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
					type: "single",
					collapsible: true,
					className: "w-full",
					children: faqs.map((faq, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
						value: `item-${i}`,
						className: "border-border",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
							className: "text-left text-lg font-semibold hover:text-primary transition-colors py-4",
							children: faq.question
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, {
							className: "text-muted-foreground text-base leading-relaxed pb-4",
							children: faq.answer
						})]
					}, i))
				})
			})
		]
	});
}
function Contact() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "contact",
		className: "max-w-7xl mx-auto px-6 py-24 md:py-32 overflow-hidden",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
			initial: "hidden",
			whileInView: "visible",
			viewport: {
				once: true,
				amount: .2
			},
			variants: fadeInUp,
			className: "relative rounded-3xl border border-border bg-surface/60 p-10 md:p-16 overflow-hidden noise",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -top-20 -right-20 size-80 rounded-full bg-primary/20 blur-3xl" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute -bottom-20 -left-20 size-80 rounded-full bg-accent/15 blur-3xl" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-mono text-xs text-primary mb-4",
							children: "09 — CONTACT"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
							className: "text-4xl md:text-6xl font-bold tracking-tight max-w-3xl text-balance",
							children: ["Got an AI or security problem worth solving? ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-gradient",
								children: "Let's talk."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-6 text-muted-foreground max-w-xl",
							children: "Open to freelance, full-time, advisory and speaking. Fastest reply is via email or LinkedIn."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-10 grid sm:grid-cols-2 gap-4 max-w-2xl",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "mailto:fayazpm4v@gmail.com",
									className: "group rounded-xl border border-border p-5 hover:border-primary transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-mono text-muted-foreground",
										children: "EMAIL"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 font-medium group-hover:text-primary",
										children: "fayazpm4v@gmail.com"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "tel:+918129269317",
									className: "group rounded-xl border border-border p-5 hover:border-primary transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-mono text-muted-foreground",
										children: "PHONE"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 font-medium group-hover:text-primary",
										children: "+91 81292 69317"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "https://www.linkedin.com/in/fayaz-pm/",
									target: "_blank",
									rel: "noreferrer",
									className: "group rounded-xl border border-border p-5 hover:border-primary transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-mono text-muted-foreground",
										children: "LINKEDIN"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 font-medium group-hover:text-primary",
										children: "in/fayaz-pm ↗"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
									href: "https://github.com/fayaf2",
									target: "_blank",
									rel: "noreferrer",
									className: "group rounded-xl border border-border p-5 hover:border-primary transition",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "text-xs font-mono text-muted-foreground",
										children: "GITHUB"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
										className: "mt-1 font-medium group-hover:text-primary",
										children: "@fayaf2 ↗"
									})]
								})
							]
						})
					]
				})
			]
		})
	});
}
function Footer() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-border",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row gap-3 items-center justify-between text-xs font-mono text-muted-foreground",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: "© 2026 Fayaz PM — Built with care." }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				"Kasaragod, IN · Dubai, UAE · ",
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-primary",
					children: "●"
				}),
				" available"
			] })]
		})
	});
}
//#endregion
export { Portfolio as component };
