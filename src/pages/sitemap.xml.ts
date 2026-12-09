import type { APIRoute } from "astro";
import { LANDINGS, SITE } from "../site/content";

export const GET: APIRoute = () => {
	const paths = ["/", "/pricing", "/leasehold", ...LANDINGS.map((l) => `/${l.slug}`)];
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE.origin}${p}</loc></url>`).join("\n")}
</urlset>
`;
	return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
