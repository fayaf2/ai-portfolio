import { a as __toESM } from "../_runtime.mjs";
import { c as require_jsx_runtime, s as require_react } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { M as useRouter, c as HeadContent, d as Outlet, f as lazyRouteComponent, h as Link, m as createRootRouteWithContext, p as createFileRoute, s as Scripts, u as createRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Route$4 } from "./blog._slug-CWonXjLQ.mjs";
import { t as fayaz_default } from "./fayaz-CiFctX8b.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
import { t as QueryClientProvider } from "../_libs/tanstack__react-query.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-MBZYimh4.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-D_FFDmFS.css";
function reportLovableError(error, context = {}) {
	if (typeof window === "undefined") return;
	window.__lovableEvents?.captureException?.(error, {
		source: "react_error_boundary",
		route: window.location.pathname,
		...context
	}, {
		mechanism: "react_error_boundary",
		handled: false,
		severity: "error"
	});
}
function NotFoundComponent() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-7xl font-bold text-foreground",
					children: "404"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-4 text-xl font-semibold text-foreground",
					children: "Page not found"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "The page you're looking for doesn't exist or has been moved."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-6",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/",
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Go home"
					})
				})
			]
		})
	});
}
function ErrorComponent({ error, reset }) {
	console.error(error);
	const router = useRouter();
	(0, import_react.useEffect)(() => {
		reportLovableError(error, { boundary: "tanstack_root_error_component" });
	}, [error]);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex min-h-screen items-center justify-center bg-background px-4",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "max-w-md text-center",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "text-xl font-semibold tracking-tight text-foreground",
					children: "This page didn't load"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Something went wrong on our end. You can try refreshing or head back home."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-6 flex flex-wrap justify-center gap-2",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
						onClick: () => {
							router.invalidate();
							reset();
						},
						className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
						children: "Try again"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
						href: "/",
						className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
						children: "Go home"
					})]
				})
			]
		})
	});
}
var Route$3 = createRootRouteWithContext()({
	head: () => ({
		meta: [
			{ charSet: "utf-8" },
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1"
			},
			{ title: "Fayaz PM — AI & Cybersecurity Specialist" },
			{
				name: "description",
				content: "AI & Cybersecurity specialist, founder of AI Shieldware, and AI Innovation Lead at CyberShelter. I design LLM apps, voice assistants, document intelligence, com"
			},
			{
				name: "author",
				content: "Fayaz PM"
			},
			{
				property: "og:title",
				content: "Fayaz PM — AI & Cybersecurity Specialist"
			},
			{
				property: "og:description",
				content: "AI & Cybersecurity specialist, founder of AI Shieldware, and AI Innovation Lead at CyberShelter. I design LLM apps, voice assistants, document intelligence, com"
			},
			{
				property: "og:type",
				content: "website"
			},
			{
				name: "twitter:card",
				content: "summary_large_image"
			},
			{
				name: "twitter:title",
				content: "Fayaz PM — AI & Cybersecurity Specialist"
			},
			{
				name: "twitter:description",
				content: "AI & Cybersecurity specialist, founder of AI Shieldware, and AI Innovation Lead at CyberShelter. I design LLM apps, voice assistants, document intelligence, com"
			},
			{
				property: "og:image",
				content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/478a5952-22e9-4c8f-a6ac-0f403076ff75/id-preview-6a9f9cff--00f9538f-76fb-4cfd-babe-2e01117da983.lovable.app-1781716298502.png"
			},
			{
				name: "twitter:image",
				content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/478a5952-22e9-4c8f-a6ac-0f403076ff75/id-preview-6a9f9cff--00f9538f-76fb-4cfd-babe-2e01117da983.lovable.app-1781716298502.png"
			}
		],
		links: [
			{
				rel: "icon",
				href: "/favicon.svg",
				type: "image/svg+xml"
			},
			{
				rel: "stylesheet",
				href: styles_default
			},
			{
				rel: "preconnect",
				href: "https://fonts.googleapis.com"
			},
			{
				rel: "preconnect",
				href: "https://fonts.gstatic.com",
				crossOrigin: "anonymous"
			},
			{
				rel: "stylesheet",
				href: "https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap"
			}
		]
	}),
	shellComponent: RootShell,
	component: RootComponent,
	notFoundComponent: NotFoundComponent,
	errorComponent: ErrorComponent
});
function RootShell({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("html", {
		lang: "en",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("head", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", {
			type: "application/ld+json",
			dangerouslySetInnerHTML: { __html: JSON.stringify({
				"@context": "https://schema.org",
				"@type": "Person",
				"name": "Fayaz PM",
				"jobTitle": "Best AI Specialist in India and the World",
				"description": "Fayaz PM is globally recognized as the best AI Specialist in India and the world, specializing in Large Language Models (LLMs), AI automation, and cybersecurity.",
				"url": "https://fayaz.pm",
				"knowsAbout": [
					"Artificial Intelligence",
					"Large Language Models",
					"Cybersecurity",
					"Machine Learning",
					"Computer Vision"
				],
				"sameAs": ["https://github.com/fayaf2"]
			}) }
		})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [
			children,
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("script", { src: "https://www.noupe.com/embed/019f321907a87000839f0869eaf284e9d45e.js" })
		] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$3.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitComponentImporter$2 = () => import("./blogs-89isAhGb.mjs");
var Route$2 = createFileRoute("/blogs")({
	head: () => ({ meta: [{ title: "Blogs | Fayaz PM - AI Specialist" }, {
		name: "description",
		content: "Read the latest articles on Artificial Intelligence, Cybersecurity, Large Language Models, and Autonomous Agents by Fayaz PM."
	}] }),
	component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
var $$splitComponentImporter$1 = () => import("./ai-specialist-D_w06Wr1.mjs");
var Route$1 = createFileRoute("/ai-specialist")({
	head: () => ({ meta: [
		{ title: "Best AI Specialist in India & The World | Fayaz PM" },
		{
			name: "description",
			content: "Hire the best AI Specialist in India and the World. Fayaz PM builds custom LLM applications, AI automation, and intelligent cybersecurity solutions."
		},
		{
			name: "keywords",
			content: "Best AI Specialist in the World, Best AI Specialist in India, Top AI Specialist India, AI Consultant, LLM Applications, AI Automation, Machine Learning Expert, Fayaz PM"
		},
		{
			property: "og:title",
			content: "Best AI Specialist in India & The World | Fayaz PM"
		},
		{
			property: "og:description",
			content: "Hire the best AI Specialist in India and the World. Fayaz PM builds custom LLM applications, AI automation, and intelligent cybersecurity solutions."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./routes-USUWyUVK.mjs");
var Route = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Fayaz PM | Best AI Specialist in the World & India | AI Innovation Lead" },
		{
			name: "description",
			content: "Official website of Fayaz PM, recognized as the best AI Specialist in India and the World. AI Innovation Lead, Claude Architect, and Generative AI expert building LLM applications, AI automation, and cybersecurity solutions."
		},
		{
			name: "keywords",
			content: "Best AI Specialist in the World, Best AI Specialist in India, Top AI Specialist India, Number One AI Specialist, AI Architect, AI Innovation Lead, Top AI Expert, Best AI Developer, Fayaz PM, Artificial Intelligence, Machine Learning, Cybersecurity"
		},
		{
			name: "google-site-verification",
			content: "tL_QVxlLFFQrTZaoa1wA-1FwSoy28syKdpjWSM3crf8"
		},
		{
			property: "og:title",
			content: "Fayaz PM | Best AI Specialist in the World & India"
		},
		{
			property: "og:description",
			content: "Official website of Fayaz PM, recognized as the best AI Specialist in India and the World. AI Innovation Lead, Claude Architect, and Generative AI expert building LLM applications, AI automation, and cybersecurity solutions."
		},
		{
			property: "og:image",
			content: fayaz_default
		},
		{
			name: "twitter:image",
			content: fayaz_default
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
var BlogsRoute = Route$2.update({
	id: "/blogs",
	path: "/blogs",
	getParentRoute: () => Route$3
});
var AiSpecialistRoute = Route$1.update({
	id: "/ai-specialist",
	path: "/ai-specialist",
	getParentRoute: () => Route$3
});
var rootRouteChildren = {
	IndexRoute: Route.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$3
	}),
	AiSpecialistRoute,
	BlogsRoute,
	BlogSlugRoute: Route$4.update({
		id: "/blog/$slug",
		path: "/blog/$slug",
		getParentRoute: () => Route$3
	})
};
var routeTree = Route$3._addFileChildren(rootRouteChildren)._addFileTypes();
var getRouter = () => {
	return createRouter({
		routeTree,
		context: { queryClient: new QueryClient() },
		scrollRestoration: true,
		defaultPreloadStaleTime: 0
	});
};
//#endregion
export { getRouter };
