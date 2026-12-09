import type { APIRoute } from "astro";
import { LANDINGS, SITE } from "../site/content";
import { LANGS, localPath } from "../site/i18n";

// Every page in every language, each listing its other language versions (hreflang).
export const GET: APIRoute = () => {
	const paths = ["/", "/pricing", "/leasehold", ...LANDINGS.map((l) => `/${l.slug}`)];
	const alternates = (p: string) =>
		LANGS.length < 2
			? ""
			: LANGS.map((l) => `<xhtml:link rel="alternate" hreflang="${l.tag}" href="${SITE.origin}${localPath(l.code, p)}"/>`).join("") +
				`<xhtml:link rel="alternate" hreflang="x-default" href="${SITE.origin}${p}"/>`;
	const urls = paths.flatMap((p) => LANGS.map((l) => `  <url><loc>${SITE.origin}${localPath(l.code, p)}</loc>${alternates(p)}</url>`));
	const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;
	return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
