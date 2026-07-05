import { t as motion } from "../_libs/framer-motion.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { h as ArrowLeft } from "../_libs/lucide-react.mjs";
import { t as blogs } from "./blogs-CINQ5vlc.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Route } from "./blog._slug-BhwiQztF.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blog._slug-DEjJVf5A.js
var import_jsx_runtime = require_jsx_runtime();
function BlogPost() {
	const { slug } = Route.useParams();
	const blog = blogs.find((b) => b.slug === slug);
	if (!blog) return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background flex flex-col items-center justify-center text-foreground",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
			className: "text-4xl font-bold mb-4",
			children: "Article Not Found"
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
			to: "/",
			className: "text-primary hover:underline font-medium flex items-center gap-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), " Return Home"]
		})]
	});
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background text-foreground bg-hero",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
			className: "sticky top-0 z-50 backdrop-blur-xl bg-background/60 border-b border-border",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "max-w-4xl mx-auto px-6 py-4 flex items-center justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
					to: "/",
					className: "flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition font-medium",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowLeft, { className: "w-4 h-4" }), "Back to Home"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "font-mono text-sm font-semibold tracking-widest text-primary flex items-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "size-2 rounded-full bg-primary animate-pulse-dot" }), "fayaz.pm"]
				})]
			})
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("main", {
			className: "max-w-4xl mx-auto px-6 py-12 md:py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
				initial: {
					opacity: 0,
					y: 20
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: {
					duration: .6,
					ease: "easeOut"
				},
				className: "mx-auto",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mb-10 text-center",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center justify-center gap-4 mb-6",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-xs text-primary uppercase tracking-wider bg-primary/10 px-3 py-1 rounded-full",
									children: blog.tag
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-mono text-xs text-muted-foreground",
									children: blog.date
								})]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
								className: "text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6 text-balance text-foreground",
								children: blog.title
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-xl text-muted-foreground leading-relaxed max-w-2xl mx-auto text-balance",
								children: blog.summary
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "w-full aspect-[16/9] md:aspect-[2.5/1] overflow-hidden rounded-2xl border border-border mb-16 relative",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
							src: blog.image,
							alt: blog.title,
							className: "absolute inset-0 size-full object-cover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "max-w-3xl mx-auto text-foreground/90 \n                       [&>p]:mb-6 [&>p]:text-lg [&>p]:leading-relaxed\n                       [&>h3]:text-2xl [&>h3]:font-bold [&>h3]:mt-12 [&>h3]:mb-4 [&>h3]:text-foreground\n                       [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul>li]:mb-2 [&>ul>li]:text-lg [&>ul>li]:leading-relaxed\n                       [&>strong]:text-foreground [&>strong]:font-semibold",
						dangerouslySetInnerHTML: { __html: blog.content }
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-3xl mx-auto mt-20 pt-10 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-6",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-semibold text-lg",
							children: "Written by Fayaz P M"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-sm text-muted-foreground",
							children: "The AI Specialist"
						})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/",
							className: "px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:opacity-90 transition",
							children: "Explore My Work"
						})]
					})
				]
			})
		})]
	});
}
//#endregion
export { BlogPost as component };
