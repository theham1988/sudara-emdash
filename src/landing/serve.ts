import type { APIRoute } from "astro";

/** Google Tag Manager container for sudaraphuket.com (GA4 and Google Ads run inside it). */
export const GTM_ID = "GTM-MZSVLZCD";

const gtmHead = `<script>(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');</script>`;
const gtmBody = `<noscript><iframe src="https://www.googletagmanager.com/ns.html?id=${GTM_ID}" height="0" width="0" style="display:none;visibility:hidden"></iframe></noscript>`;

export interface LandingMeta {
	title: string;
	description: string;
}

/**
 * Serves a standalone landing page. The files in src/landing/*.html are the same
 * fragments that are pasted into the Squarespace Code Blocks, so one file serves both.
 * Here each is wrapped in a full document.
 *
 * On the workers.dev staging address the page is kept out of Google and GTM is left
 * out, so previews do not count as visits or conversions.
 */
export function landingRoute(fragment: string, meta: LandingMeta): APIRoute {
	const doc = (live: boolean) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${meta.title}</title>
<meta name="description" content="${meta.description}">
${live ? gtmHead : '<meta name="robots" content="noindex, nofollow">'}
<style>html,body{margin:0;padding:0}#sati-lp{width:100%!important;margin-left:0!important}</style>
</head>
<body>
${live ? gtmBody : ""}
${fragment}
</body>
</html>`;
	const pages = { live: doc(true), staging: doc(false) };

	return ({ url }) => {
		const staging = url.hostname.endsWith(".workers.dev") || url.hostname === "localhost";
		const headers: Record<string, string> = {
			"Content-Type": "text/html; charset=utf-8",
			"Cache-Control": "public, max-age=300",
		};
		if (staging) headers["X-Robots-Tag"] = "noindex, nofollow";
		return new Response(staging ? pages.staging : pages.live, { headers });
	};
}
