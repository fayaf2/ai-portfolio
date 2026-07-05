import { t as motion } from "../_libs/framer-motion.mjs";
import { c as require_jsx_runtime } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { h as ArrowRight } from "../_libs/lucide-react.mjs";
import { t as blogs } from "./blogs-YFCN3S8f.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blogs-Bd_3nU5e.js
var import_jsx_runtime = require_jsx_runtime();
function BlogsPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "min-h-screen bg-background text-foreground pt-32 pb-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.div, {
				initial: {
					opacity: 0,
					y: 20
				},
				animate: {
					opacity: 1,
					y: 0
				},
				transition: { duration: .5 },
				className: "text-center max-w-3xl mx-auto mb-16",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
					className: "text-4xl md:text-5xl font-bold tracking-tight mb-6",
					children: ["Insights & ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-primary",
						children: "Articles"
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xl text-muted-foreground",
					children: "Deep technical dives into Artificial Intelligence, LLMs, and Cybersecurity."
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid sm:grid-cols-2 lg:grid-cols-3 gap-6",
				children: blogs.map((b, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(motion.article, {
					initial: {
						opacity: 0,
						y: 30
					},
					animate: {
						opacity: 1,
						y: 0
					},
					transition: {
						delay: index * .1,
						duration: .5
					},
					className: "group relative flex flex-col items-start justify-between rounded-2xl border border-border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:border-primary/50 overflow-hidden",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 bg-gradient-to-b from-transparent to-black/60 z-10 pointer-events-none" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: `/blog/$slug`,
							params: { slug: b.slug },
							className: "absolute inset-0 z-20",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "sr-only",
								children: "View Article"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "relative w-full h-48 mb-6 overflow-hidden rounded-xl border border-border/50 bg-muted",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
								src: b.image,
								alt: b.title,
								className: "object-cover w-full h-full transition-transform duration-500 group-hover:scale-105",
								loading: "lazy"
							})
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-30 flex-1",
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "flex items-center gap-x-4 text-xs mb-4",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("time", {
										dateTime: b.date,
										className: "text-muted-foreground font-mono",
										children: b.date
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "relative z-10 rounded-full bg-primary/10 px-3 py-1.5 font-medium text-primary uppercase tracking-wider text-[10px]",
										children: b.tag
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
									className: "mt-3 text-xl font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2",
									children: b.title
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
									className: "mt-4 text-sm leading-relaxed text-muted-foreground line-clamp-3",
									children: b.summary
								})
							]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "relative z-30 mt-6 flex items-center text-sm font-semibold text-primary",
							children: ["Read Article ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" })]
						})
					]
				}, b.slug))
			})]
		})
	});
}
//#endregion
export { BlogsPage as component };
