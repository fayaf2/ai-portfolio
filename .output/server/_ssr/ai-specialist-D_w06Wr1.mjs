import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { c as Lock, i as Phone, t as Zap } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/ai-specialist-D_w06Wr1.js
var import_jsx_runtime = require_jsx_runtime();
function AISpecialistLandingPage() {
	const handleSubmit = (e) => {
		e.preventDefault();
		const formData = new FormData(e.currentTarget);
		const name = formData.get("name");
		const email = formData.get("email");
		const website = formData.get("website");
		const location = formData.get("location");
		const phone = formData.get("phone");
		const service = formData.get("service");
		const message = formData.get("message");
		const subject = encodeURIComponent(`New AI Consultation Request from ${name}`);
		const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nPhone: ${phone}\nWebsite: ${website || "N/A"}\nLocation: ${location || "N/A"}\nService Requested: ${service || "N/A"}\n\nMessage:\n${message}`);
		window.location.href = `mailto:fayazpm4v@gmail.com?subject=${subject}&body=${body}`;
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground bg-hero font-sans selection:bg-primary/30",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "absolute top-0 w-full z-50",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "max-w-7xl mx-auto px-6 py-6 flex items-center justify-between",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
					href: "/",
					className: "flex items-center gap-2 text-muted-foreground hover:text-foreground transition",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-semibold tracking-tight text-xl",
						children: "fayaz.pm"
					})
				})
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative pt-32 pb-20 md:pt-40 md:pb-32 px-6 max-w-7xl mx-auto flex flex-col lg:flex-row items-center lg:items-start gap-16 lg:gap-12 min-h-screen",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex-1 text-foreground z-10 w-full",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-border bg-surface/40 backdrop-blur-sm text-[10px] sm:text-xs font-semibold tracking-[0.15em] uppercase text-foreground mb-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Zap, {
							className: "w-3.5 h-3.5 text-primary",
							fill: "currentColor"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Kerala's #1 AI Specialist • Certified AI Engineer" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
						className: "text-5xl sm:text-6xl md:text-7xl lg:text-[5.5rem] font-medium leading-[1.05] tracking-tight mb-8",
						children: [
							"Best AI",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Specialist",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"in Kerala —",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Architecting",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
							"Smart Systems."
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "text-lg md:text-xl text-muted-foreground max-w-xl leading-relaxed mb-10",
						children: "Fayaz PM is Kerala's most trusted AI expert with 5+ years of proven results. Using cutting-edge AI tools, LLMs, and battle-tested architecture, he's built intelligent, automated systems for clients in Dubai, Qatar, UK, and across India."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex flex-wrap items-center gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "#consultation-form",
							className: "px-8 py-4 bg-primary text-primary-foreground font-semibold rounded hover:opacity-90 transition shadow-lg text-sm sm:text-base inline-flex items-center justify-center",
							children: "Get Free AI Consultation"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "tel:+918129269317",
							className: "px-8 py-4 border border-border text-foreground font-medium rounded hover:bg-surface/50 transition flex items-center gap-2 text-sm sm:text-base",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "w-4 h-4 text-primary" }), "Call Now"]
						})]
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "w-full max-w-lg lg:w-[480px] shrink-0 z-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "bg-surface/60 rounded-xl border border-border shadow-2xl p-8 md:p-10 text-foreground backdrop-blur-md",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-2xl sm:text-3xl font-light text-foreground mb-8 text-center sm:text-left tracking-tight",
						children: "Get Your Free AI Consultation"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
						id: "consultation-form",
						className: "space-y-6",
						onSubmit: handleSubmit,
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									name: "name",
									placeholder: "Your Name",
									required: true,
									className: "w-full border-b border-border pb-2 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "email",
									name: "email",
									placeholder: "Your Email",
									required: true,
									className: "w-full border-b border-border pb-2 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
								}) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									name: "website",
									placeholder: "Website (Optional)",
									className: "w-full border-b border-border pb-2 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "text",
									name: "location",
									placeholder: "Location",
									className: "w-full border-b border-border pb-2 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
								}) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "grid grid-cols-1 sm:grid-cols-2 gap-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									type: "tel",
									name: "phone",
									placeholder: "Your Mobile Number",
									className: "w-full border-b border-border pb-2 bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary transition-colors"
								}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
									name: "service",
									defaultValue: "",
									className: "w-full border-b border-border pb-2 bg-transparent text-sm text-muted-foreground focus:outline-none focus:border-primary transition-colors appearance-none cursor-pointer",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "",
											disabled: true,
											children: "Select Service"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "llm",
											children: "LLM Application Development"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "automation",
											children: "AI Automation"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "chatbot",
											children: "AI Chatbot"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "security",
											children: "AI Cybersecurity"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "consulting",
											children: "AI Consulting"
										})
									]
								}) })]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4 text-sm text-muted-foreground pt-2",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "Enter Sum:" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "font-semibold text-foreground",
										children: "3 + 2"
									}),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										type: "text",
										placeholder: "?",
										required: true,
										pattern: "5",
										title: "The sum is 5",
										className: "w-16 bg-surface border border-border rounded px-3 py-1.5 text-center text-sm focus:outline-none focus:border-primary transition-colors text-foreground"
									})
								]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								name: "message",
								placeholder: "Type Message Here",
								rows: 4,
								className: "w-full bg-surface border border-border rounded-md p-4 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary transition-shadow resize-none"
							}) }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "w-full bg-primary hover:opacity-90 text-primary-foreground font-medium py-3.5 rounded transition-colors text-sm sm:text-base mt-2 shadow-sm",
								children: "Claim My Free Consultation"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-center gap-1.5 text-[11px] text-muted-foreground mt-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Lock, { className: "w-3 h-3" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "No spam. 100% confidential. Response within 24 hours." })]
							})
						]
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute top-1/2 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-primary/20 blur-[100px] rounded-full pointer-events-none -z-10" })]
			})]
		})]
	});
}
//#endregion
export { AISpecialistLandingPage as component };
