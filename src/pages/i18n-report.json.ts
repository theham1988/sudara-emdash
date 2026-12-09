import type { APIRoute } from "astro";
import { report } from "../site/i18n";

// Read by scripts/i18n-check.mjs after it has opened every page: the English texts the pages use,
// and what each language is missing. Answers on localhost and staging only.
export const GET: APIRoute = ({ url }) => {
	const staging = url.hostname.endsWith(".workers.dev") || url.hostname === "localhost" || url.hostname === "127.0.0.1";
	if (!staging) return new Response("Not found", { status: 404 });
	return new Response(JSON.stringify(report()), { headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });
};
