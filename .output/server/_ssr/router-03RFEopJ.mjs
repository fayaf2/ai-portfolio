import { a as __toESM } from "../_runtime.mjs";
import { n as require_react, r as require_jsx_runtime, t as QueryClientProvider } from "../_libs/react+tanstack__react-query.mjs";
import { M as useRouter, c as HeadContent, d as Outlet, f as lazyRouteComponent, h as Link, m as createRootRouteWithContext, p as createFileRoute, s as Scripts, u as createRouter } from "../_libs/@tanstack/react-router+[...].mjs";
import { t as Route$3 } from "./blog._slug-CxvPIT7Z.mjs";
import { t as fayaz_default } from "./fayaz-CiFctX8b.mjs";
import { t as QueryClient } from "../_libs/tanstack__query-core.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/router-03RFEopJ.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var styles_default = "/assets/styles-CpXJF--Z.css";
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
var Route$2 = createRootRouteWithContext()({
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
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("head", { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(HeadContent, {}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("body", { children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Scripts, {})] })]
	});
}
function RootComponent() {
	const { queryClient } = Route$2.useRouteContext();
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(QueryClientProvider, {
		client: queryClient,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Outlet, {})
	});
}
var $$splitComponentImporter$1 = () => import("./ai-specialist-D_w06Wr1.mjs");
var Route$1 = createFileRoute("/ai-specialist")({
	head: () => ({ meta: [
		{ title: "Best AI Specialist in Kerala | Fayaz PM" },
		{
			name: "description",
			content: "Hire the best AI Specialist in Kerala. Fayaz PM builds custom LLM applications, AI automation, and intelligent cybersecurity solutions."
		},
		{
			name: "keywords",
			content: "AI Specialist Kerala, Best AI Developer in Kerala, AI Consultant, LLM Applications, AI Automation, Machine Learning Expert Kerala, Fayaz PM"
		},
		{
			property: "og:title",
			content: "Best AI Specialist in Kerala | Fayaz PM"
		},
		{
			property: "og:description",
			content: "Hire the best AI Specialist in Kerala. Fayaz PM builds custom LLM applications, AI automation, and intelligent cybersecurity solutions."
		}
	] }),
	component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
var $$splitComponentImporter = () => import("./routes-_7cMCuwM.mjs");
var Route = createFileRoute("/")({
	head: () => ({ meta: [
		{ title: "Fayaz PM | AI Specialist | AI Innovation Lead | Cybersecurity Specialist" },
		{
			name: "description",
			content: "Official website of Fayaz PM, AI Innovation Lead, AI Specialist, Claude Architect, and Generative AI expert building LLM applications, AI automation, intelligent systems, and cybersecurity solutions."
		},
		{
			name: "keywords",
			content: "Number One AI Specialist, AI Architect, AI Innovation Lead, Top AI Expert, Best AI Developer, Fayaz PM, Artificial Intelligence, Machine Learning, Cybersecurity"
		},
		{
			name: "google-site-verification",
			content: "tL_QVxlLFFQrTZaoa1wA-1FwSoy28syKdpjWSM3crf8"
		},
		{
			property: "og:title",
			content: "Fayaz PM | AI Specialist | AI Innovation Lead | Cybersecurity Specialist"
		},
		{
			property: "og:description",
			content: "Official website of Fayaz PM, AI Innovation Lead, AI Specialist, Claude Architect, and Generative AI expert building LLM applications, AI automation, intelligent systems, and cybersecurity solutions."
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
var AiSpecialistRoute = Route$1.update({
	id: "/ai-specialist",
	path: "/ai-specialist",
	getParentRoute: () => Route$2
});
var rootRouteChildren = {
	IndexRoute: Route.update({
		id: "/",
		path: "/",
		getParentRoute: () => Route$2
	}),
	AiSpecialistRoute,
	BlogSlugRoute: Route$3.update({
		id: "/blog/$slug",
		path: "/blog/$slug",
		getParentRoute: () => Route$2
	})
};
var routeTree = Route$2._addFileChildren(rootRouteChildren)._addFileTypes();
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
