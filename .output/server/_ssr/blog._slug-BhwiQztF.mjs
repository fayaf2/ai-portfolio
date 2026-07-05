import { t as blogs } from "./blogs-CINQ5vlc.mjs";
import { f as lazyRouteComponent, p as createFileRoute } from "../_libs/@tanstack/react-router+[...].mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/blog._slug-BhwiQztF.js
var $$splitComponentImporter = () => import("./blog._slug-DEjJVf5A.mjs");
var Route = createFileRoute("/blog/$slug")({
	head: ({ params }) => {
		const blog = blogs.find((b) => b.slug === params.slug);
		if (!blog) return { meta: [{ title: "Blog Not Found | Fayaz PM" }] };
		return { meta: [
			{ title: `${blog.title} | Fayaz PM` },
			{
				name: "description",
				content: blog.summary
			},
			{
				property: "og:title",
				content: blog.title
			},
			{
				property: "og:description",
				content: blog.summary
			},
			{
				property: "og:image",
				content: blog.image
			}
		] };
	},
	component: lazyRouteComponent($$splitComponentImporter, "component")
});
//#endregion
export { Route as t };
