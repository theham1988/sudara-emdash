import { defineMiddleware } from "astro:middleware";
import { currencyFor } from "./site/fx";
import { DEFAULT_LANG, detectLang, isLang, localPath, splitPath } from "./site/i18n";

/**
 * Language and location for every page request.
 *
 * - /th/pricing is served by the same page as /pricing, in Thai. A prefixed address is never
 *   redirected: an ad or a link that names a language always gets that language.
 * - An address with no prefix is English. On it, a visitor who has chosen a language before
 *   (cookie sati_lang), or a first-time visitor whose browser asks for another language we have,
 *   is sent once to the same page in that language, query string included, so UTMs and click ids
 *   arrive intact. Search engines and ad checkers are never redirected.
 * - ?hl=<code> is what the language switch links carry: it stores the choice and cleans the address.
 * - The visitor's country (from Cloudflare) picks the currency shown next to baht prices and the
 *   dialling code preselected in the form.
 */
const BOTS = /bot|crawl|spider|slurp|facebookexternalhit|whatsapp|telegram|preview|lighthouse|pagespeed|inspectiontool|headlesschrome/i;
const YEAR = 60 * 60 * 24 * 365;

export const onRequest = defineMiddleware(async (context, next) => {
	const { request, url, cookies } = context;
	const pathname = url.pathname;
	// Admin, assets, the sitemap and other files are none of this middleware's business.
	if ((request.method !== "GET" && request.method !== "HEAD") || pathname.startsWith("/_") || /\.[a-z0-9]+$/i.test(pathname)) {
		return next();
	}

	const staging = url.hostname.endsWith(".workers.dev") || url.hostname === "localhost" || url.hostname === "127.0.0.1";
	const cf = (request as unknown as { cf?: { country?: string } }).cf;
	let country = String(request.headers.get("cf-ipcountry") || cf?.country || "").toUpperCase();
	// On staging, ?cc=FR shows the site as a visitor from France sees it.
	if (staging && url.searchParams.get("cc")) country = String(url.searchParams.get("cc")).toUpperCase();
	if (!/^[A-Z]{2}$/.test(country) || country === "XX" || country === "T1") country = "";

	const { lang, path, prefixed } = splitPath(pathname);

	// The language switch.
	const hl = url.searchParams.get("hl");
	if (hl && isLang(hl)) {
		cookies.set("sati_lang", hl, { path: "/", maxAge: YEAR, sameSite: "lax" });
		const clean = new URLSearchParams(url.search);
		clean.delete("hl");
		const query = clean.toString();
		return context.redirect(localPath(hl, path) + (query ? `?${query}` : ""), 302);
	}

	// An address with no prefix: honour an earlier choice, else go by the browser, once.
	if (!prefixed && !BOTS.test(request.headers.get("user-agent") || "")) {
		const chosen = cookies.get("sati_lang")?.value;
		const want = chosen && isLang(chosen) ? chosen : detectLang(request.headers.get("accept-language"), country);
		if (want !== DEFAULT_LANG) {
			const res = context.redirect(localPath(want, path) + url.search, 302);
			res.headers.set("Cache-Control", "private, no-store");
			res.headers.set("Vary", "Accept-Language, Cookie");
			return res;
		}
	}

	context.locals.site = { lang, path, country, currency: currencyFor(country) };
	const res = await (prefixed ? next(path + url.search) : next());
	if ((res.headers.get("Content-Type") || "").includes("text/html")) {
		res.headers.set("Content-Language", lang);
		if (!prefixed) res.headers.append("Vary", "Accept-Language, Cookie");
	}
	return res;
});
