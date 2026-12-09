import type { APIRoute } from "astro";
import { SITE } from "../site/content";

// Previews on workers.dev and localhost are closed to crawlers.
export const GET: APIRoute = ({ url }) => {
	const staging = url.hostname.endsWith(".workers.dev") || url.hostname === "localhost" || url.hostname === "127.0.0.1";
	const body = staging
		? "User-agent: *\nDisallow: /\n"
		: `User-agent: *\nAllow: /\nDisallow: /_emdash/\n\nSitemap: ${SITE.origin}/sitemap.xml\n`;
	return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
