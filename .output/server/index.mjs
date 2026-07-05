globalThis.__nitro_main__ = import.meta.url;
import { a as FastResponse, n as HTTPError, r as defineLazyEventHandler, t as H3Core } from "./_libs/h3+rou3+srvx.mjs";
import { t as HookableCore } from "./_libs/hookable.mjs";
//#region #nitro-vite-setup
function lazyService(loader) {
	let promise, mod;
	return { fetch(req) {
		if (mod) return mod.fetch(req);
		if (!promise) promise = loader().then((_mod) => mod = _mod.default || _mod);
		return promise.then((mod) => mod.fetch(req));
	} };
}
var services = { ["ssr"]: lazyService(() => import("./_ssr/ssr.mjs")) };
globalThis.__nitro_vite_envs__ = services;
//#endregion
//#region #nitro/virtual/public-assets-data
var public_assets_data_default = {
	"/favicon.svg": {
		"type": "image/svg+xml",
		"etag": "\"215-MfPoDwGf/v8nXWBJcQBPtNA68OI\"",
		"mtime": "2026-06-28T14:12:31.748Z",
		"size": 533,
		"path": "../public/favicon.svg"
	},
	"/googlecac5a48d5742589f.html": {
		"type": "text/html; charset=utf-8",
		"etag": "\"35-x8LWZ/nzrXDmBoGqSlAnS2X12Lk\"",
		"mtime": "2026-06-28T13:58:37.183Z",
		"size": 53,
		"path": "../public/googlecac5a48d5742589f.html"
	},
	"/assets/ai-specialist-BiB5DOWC.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1eca-7RT36yG9u8XARuqiPTVPWXtTszo\"",
		"mtime": "2026-07-05T12:49:21.539Z",
		"size": 7882,
		"path": "../public/assets/ai-specialist-BiB5DOWC.js"
	},
	"/sitemap.xml": {
		"type": "application/xml",
		"etag": "\"108-+Dbn9pOhDVOwD2OvWQ2a5kTjVCs\"",
		"mtime": "2026-06-28T14:11:04.717Z",
		"size": 264,
		"path": "../public/sitemap.xml"
	},
	"/assets/createLucideIcon-B_1GbDvl.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"4ab-Y4enwiXY2yAcF1Gu2b12sxHBTW8\"",
		"mtime": "2026-07-05T12:49:21.541Z",
		"size": 1195,
		"path": "../public/assets/createLucideIcon-B_1GbDvl.js"
	},
	"/assets/blog._slug-DnwNl46Y.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"e77-zHZx3j50iD1NLCZY5Dsa7SHvqJw\"",
		"mtime": "2026-07-05T12:49:21.539Z",
		"size": 3703,
		"path": "../public/assets/blog._slug-DnwNl46Y.js"
	},
	"/assets/blogs-B8mynbuG.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"b0c-t8n9C9GILQtC9HIWoURo0WsTRYM\"",
		"mtime": "2026-07-05T12:49:21.540Z",
		"size": 2828,
		"path": "../public/assets/blogs-B8mynbuG.js"
	},
	"/assets/blog-1.png": {
		"type": "image/png",
		"etag": "\"f6c01-fNVMuqrYFpL+ZLPWdPZclfTH0bE\"",
		"mtime": "2026-07-05T12:24:46.687Z",
		"size": 1010689,
		"path": "../public/assets/blog-1.png"
	},
	"/assets/blog-10.png": {
		"type": "image/png",
		"etag": "\"d8753-A0nzy7qhPJxwdO9rmO+P0hBX1Ko\"",
		"mtime": "2026-07-05T12:33:03.933Z",
		"size": 886611,
		"path": "../public/assets/blog-10.png"
	},
	"/assets/blog-14.png": {
		"type": "image/png",
		"etag": "\"e4fb7-pqM2HI/B7NlQ8wqKOzRZPCyuqyE\"",
		"mtime": "2026-07-05T12:34:26.802Z",
		"size": 937911,
		"path": "../public/assets/blog-14.png"
	},
	"/assets/blog-17.png": {
		"type": "image/png",
		"etag": "\"ef45e-yYgZR0hhpuEudkImHd0X3xgFJbI\"",
		"mtime": "2026-07-05T12:35:02.442Z",
		"size": 980062,
		"path": "../public/assets/blog-17.png"
	},
	"/assets/blog-2.png": {
		"type": "image/png",
		"etag": "\"eecdd-UqiwOlusfLmL5K+/zAwvgIqD5yQ\"",
		"mtime": "2026-07-05T12:27:08.321Z",
		"size": 978141,
		"path": "../public/assets/blog-2.png"
	},
	"/assets/blog-3.png": {
		"type": "image/png",
		"etag": "\"e7661-mO8Db/YNpaJQKFjs1ddxgDYjquM\"",
		"mtime": "2026-07-05T12:27:20.014Z",
		"size": 947809,
		"path": "../public/assets/blog-3.png"
	},
	"/assets/blog-4.png": {
		"type": "image/png",
		"etag": "\"f0d54-i8fcEHXmGGD21pMedpynq/2hdxs\"",
		"mtime": "2026-07-05T12:27:32.327Z",
		"size": 986452,
		"path": "../public/assets/blog-4.png"
	},
	"/assets/blog-5.png": {
		"type": "image/png",
		"etag": "\"ff045-InhJhmrtKX7ZL0AZdcxOv+1sTlU\"",
		"mtime": "2026-07-05T12:27:44.571Z",
		"size": 1044549,
		"path": "../public/assets/blog-5.png"
	},
	"/assets/blog-7.png": {
		"type": "image/png",
		"etag": "\"d9142-5ToOYa9p6rbzaWxAK5tIIMN/9rY\"",
		"mtime": "2026-07-05T12:32:30.643Z",
		"size": 889154,
		"path": "../public/assets/blog-7.png"
	},
	"/assets/blog-9.png": {
		"type": "image/png",
		"etag": "\"e6a9b-AFr5jd591ezuGGb0Ukm7pCn+4+4\"",
		"mtime": "2026-07-05T12:32:54.072Z",
		"size": 944795,
		"path": "../public/assets/blog-9.png"
	},
	"/assets/blog-6.png": {
		"type": "image/png",
		"etag": "\"bc76a-fsR7sxppTurzDFM42unC1aFkHO4\"",
		"mtime": "2026-07-05T12:32:17.889Z",
		"size": 771946,
		"path": "../public/assets/blog-6.png"
	},
	"/assets/blog-8.png": {
		"type": "image/png",
		"etag": "\"efdf9-jSUjfvY9eX8LZ5hGhPaBDmHNt0s\"",
		"mtime": "2026-07-05T12:32:41.387Z",
		"size": 982521,
		"path": "../public/assets/blog-8.png"
	},
	"/robots.txt": {
		"type": "text/plain; charset=utf-8",
		"etag": "\"41-9RVX5eUpkU+uk7oeKZQqxT96T3Y\"",
		"mtime": "2026-06-28T14:10:51.628Z",
		"size": 65,
		"path": "../public/robots.txt"
	},
	"/assets/blog-11.png": {
		"type": "image/png",
		"etag": "\"114248-qiJE71fJ9NfJFoE46Yi+8z3f0FU\"",
		"mtime": "2026-07-05T12:33:15.897Z",
		"size": 1131080,
		"path": "../public/assets/blog-11.png"
	},
	"/assets/blog-12.png": {
		"type": "image/png",
		"etag": "\"100495-w2P/ZuJCcwasQ/IBIDxT+XKvbiE\"",
		"mtime": "2026-07-05T12:33:27.651Z",
		"size": 1049749,
		"path": "../public/assets/blog-12.png"
	},
	"/assets/blog-13.png": {
		"type": "image/png",
		"etag": "\"10eafe-76iTnhPMk5FZ7kffmSWM1vyWDOU\"",
		"mtime": "2026-07-05T12:34:14.547Z",
		"size": 1108734,
		"path": "../public/assets/blog-13.png"
	},
	"/assets/blog-15.png": {
		"type": "image/png",
		"etag": "\"10bdde-YRXcBg8wQi2lSEr73arpTPtXgp4\"",
		"mtime": "2026-07-05T12:34:39.216Z",
		"size": 1097182,
		"path": "../public/assets/blog-15.png"
	},
	"/assets/blog-16.png": {
		"type": "image/png",
		"etag": "\"11f8ca-wKMQIn+H7i1FFMrRQ5gVPtS+yUQ\"",
		"mtime": "2026-07-05T12:34:50.080Z",
		"size": 1177802,
		"path": "../public/assets/blog-16.png"
	},
	"/assets/index-tRT96lO-.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"63208-YyaxX4eNb4ulDrlLNevws4Rbo34\"",
		"mtime": "2026-07-05T12:49:21.538Z",
		"size": 406024,
		"path": "../public/assets/index-tRT96lO-.js"
	},
	"/assets/jsx-runtime-D8nDyRPw.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"2210-qrBAUPDOR8ROKpBVNEla8AGnGKU\"",
		"mtime": "2026-07-05T12:49:21.544Z",
		"size": 8720,
		"path": "../public/assets/jsx-runtime-D8nDyRPw.js"
	},
	"/assets/proxy-CmL0fmqZ.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1d809-bzNiBF7riz2D4K4lx0IyZYADBeY\"",
		"mtime": "2026-07-05T12:49:21.546Z",
		"size": 120841,
		"path": "../public/assets/proxy-CmL0fmqZ.js"
	},
	"/assets/routes-5X963D_E.js": {
		"type": "text/javascript; charset=utf-8",
		"etag": "\"1407a-lP+4F7x2ZIUiXMKSqjuy/86i59I\"",
		"mtime": "2026-07-05T12:49:21.547Z",
		"size": 82042,
		"path": "../public/assets/routes-5X963D_E.js"
	},
	"/assets/styles-D_FFDmFS.css": {
		"type": "text/css; charset=utf-8",
		"etag": "\"1579e-2yBm8/u8W20/ejzOowChwrxLhx4\"",
		"mtime": "2026-07-05T12:49:21.551Z",
		"size": 87966,
		"path": "../public/assets/styles-D_FFDmFS.css"
	},
	"/assets/fayaz-bDJZ1LJI.png": {
		"type": "image/png",
		"etag": "\"10c6bb-tm6IL+hmDw5BQ8mgPAQPWFXL4y0\"",
		"mtime": "2026-07-05T12:49:21.549Z",
		"size": 1099451,
		"path": "../public/assets/fayaz-bDJZ1LJI.png"
	}
};
//#endregion
//#region #nitro/virtual/public-assets
var publicAssetBases = {};
function isPublicAssetURL(id = "") {
	if (public_assets_data_default[id]) return true;
	for (const base in publicAssetBases) if (id.startsWith(base)) return true;
	return false;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/route-rules.mjs
var headers = ((m) => function headersRouteRule(event) {
	for (const [key, value] of Object.entries(m.options || {})) event.res.headers.set(key, value);
});
//#endregion
//#region #nitro/virtual/routing
var findRouteRules = /* @__PURE__ */ (() => {
	const $0 = [{
		name: "headers",
		route: "/assets/**",
		handler: headers,
		options: { "cache-control": "public, max-age=31536000, immutable" }
	}];
	return (m, p) => {
		let r = [];
		if (p.charCodeAt(p.length - 1) === 47) p = p.slice(0, -1) || "/";
		let s = p.split("/");
		if (s.length > 1) {
			if (s[1] === "assets") r.unshift({
				data: $0,
				params: { "_": s.slice(2).join("/") }
			});
		}
		return r;
	};
})();
var _lazy_yPXTUB = defineLazyEventHandler(() => import("./_chunks/ssr-renderer.mjs"));
var findRoute = /* @__PURE__ */ (() => {
	const data = {
		route: "/**",
		handler: _lazy_yPXTUB
	};
	return ((_m, p) => {
		return {
			data,
			params: { "_": p.slice(1) }
		};
	});
})();
[].filter(Boolean);
//#endregion
//#region node_modules/nitro/dist/runtime/internal/error/prod.mjs
var errorHandler = (error, event) => {
	const res = defaultHandler(error, event);
	return new FastResponse(typeof res.body === "string" ? res.body : JSON.stringify(res.body, null, 2), res);
};
function defaultHandler(error, event) {
	const unhandled = error.unhandled ?? !HTTPError.isError(error);
	const { status = 500, statusText = "" } = unhandled ? {} : error;
	if (status === 404) {
		const url = event.url || new URL(event.req.url);
		const baseURL = "/";
		if (/^\/[^/]/.test(baseURL) && !url.pathname.startsWith(baseURL)) return {
			status: 302,
			headers: new Headers({ location: `${baseURL}${url.pathname.slice(1)}${url.search}` })
		};
	}
	const headers = new Headers(unhandled ? {} : error.headers);
	headers.set("content-type", "application/json; charset=utf-8");
	return {
		status,
		statusText,
		headers,
		body: {
			error: true,
			...unhandled ? {
				status,
				unhandled: true
			} : typeof error.toJSON === "function" ? error.toJSON() : {
				status,
				statusText,
				message: error.message
			}
		}
	};
}
//#endregion
//#region #nitro/virtual/error-handler
var errorHandlers = [errorHandler];
async function error_handler_default(error, event) {
	for (const handler of errorHandlers) try {
		const response = await handler(error, event, { defaultHandler });
		if (response) return response;
	} catch (error) {
		console.error(error);
	}
}
//#endregion
//#region #nitro/virtual/app
function createNitroApp() {
	const captureError = (error, errorCtx) => {
		if (errorCtx?.event) {
			const errors = errorCtx.event.req.context?.nitro?.errors;
			if (errors) errors.push({
				error,
				context: errorCtx
			});
		}
	};
	const h3App = createH3App({ onError(error, event) {
		return error_handler_default(error, event);
	} });
	let appHandler = (req) => {
		req.context ||= {};
		req.context.nitro = req.context.nitro || { errors: [] };
		return h3App.fetch(req);
	};
	return {
		fetch: appHandler,
		h3: h3App,
		hooks: void 0,
		captureError
	};
}
function createH3App(config) {
	const h3App = new H3Core(config);
	h3App["~findRoute"] = (event) => findRoute(event.req.method, event.url.pathname);
	h3App["~getMiddleware"] = (event, route) => {
		const pathname = event.url.pathname;
		const method = event.req.method;
		const middleware = [];
		const routeRules = getRouteRules(method, pathname);
		event.context.routeRules = routeRules?.routeRules;
		if (routeRules?.routeRuleMiddleware.length) middleware.push(...routeRules.routeRuleMiddleware);
		if (route?.data?.middleware?.length) middleware.push(...route.data.middleware);
		return middleware;
	};
	return h3App;
}
//#endregion
//#region node_modules/nitro/dist/runtime/internal/app.mjs
var APP_ID = "default";
function useNitroApp() {
	let instance = useNitroApp._instance;
	if (instance) return instance;
	instance = useNitroApp._instance = createNitroApp();
	globalThis.__nitro__ = globalThis.__nitro__ || {};
	globalThis.__nitro__[APP_ID] = instance;
	return instance;
}
function useNitroHooks() {
	const nitroApp = useNitroApp();
	const hooks = nitroApp.hooks;
	if (hooks) return hooks;
	return nitroApp.hooks = new HookableCore();
}
function getRouteRules(method, pathname) {
	const m = findRouteRules(method, pathname);
	if (!m?.length) return { routeRuleMiddleware: [] };
	const routeRules = {};
	for (const layer of m) for (const rule of layer.data) {
		const currentRule = routeRules[rule.name];
		if (currentRule) {
			if (rule.options === false) {
				delete routeRules[rule.name];
				continue;
			}
			if (typeof currentRule.options === "object" && typeof rule.options === "object") currentRule.options = {
				...currentRule.options,
				...rule.options
			};
			else currentRule.options = rule.options;
			currentRule.route = rule.route;
			currentRule.params = {
				...currentRule.params,
				...layer.params
			};
		} else if (rule.options !== false) routeRules[rule.name] = {
			...rule,
			params: layer.params
		};
	}
	const middleware = [];
	const orderedRules = Object.values(routeRules).sort((a, b) => (a.handler?.order || 0) - (b.handler?.order || 0));
	for (const rule of orderedRules) {
		if (rule.options === false || !rule.handler) continue;
		middleware.push(rule.handler(rule));
	}
	return {
		routeRules,
		routeRuleMiddleware: middleware
	};
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/_module-handler.mjs
function createHandler(hooks) {
	const nitroApp = useNitroApp();
	const nitroHooks = useNitroHooks();
	return {
		async fetch(request, env, context) {
			globalThis.__env__ = env;
			augmentReq(request, {
				env,
				context
			});
			const ctxExt = {};
			const url = new URL(request.url);
			if (hooks.fetch) {
				const res = await hooks.fetch(request, env, context, url, ctxExt);
				if (res) return res;
			}
			return await nitroApp.fetch(request);
		},
		scheduled(controller, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:scheduled", {
				controller,
				env,
				context
			}) || Promise.resolve());
		},
		email(message, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:email", {
				message,
				event: message,
				env,
				context
			}) || Promise.resolve());
		},
		queue(batch, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:queue", {
				batch,
				event: batch,
				env,
				context
			}) || Promise.resolve());
		},
		tail(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:tail", {
				traces,
				env,
				context
			}) || Promise.resolve());
		},
		trace(traces, env, context) {
			globalThis.__env__ = env;
			context.waitUntil(nitroHooks.callHook("cloudflare:trace", {
				traces,
				env,
				context
			}) || Promise.resolve());
		}
	};
}
function augmentReq(cfReq, ctx) {
	const req = cfReq;
	req.ip = cfReq.headers.get("cf-connecting-ip") || void 0;
	req.runtime ??= { name: "cloudflare" };
	req.runtime.cloudflare = {
		...req.runtime.cloudflare,
		...ctx
	};
	req.waitUntil = ctx.context?.waitUntil.bind(ctx.context);
}
//#endregion
//#region node_modules/nitro/dist/presets/cloudflare/runtime/cloudflare-module.mjs
var cloudflare_module_default = createHandler({ fetch(cfRequest, env, context, url) {
	if (env.ASSETS && isPublicAssetURL(url.pathname)) return env.ASSETS.fetch(cfRequest);
} });
//#endregion
export { cloudflare_module_default as default };
