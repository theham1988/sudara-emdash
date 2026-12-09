import { DEFAULT_LANG, langOf, localPath, translator, type Lang, type Tr } from "./i18n";

/** What the middleware knows about this request. */
export interface SiteLocals {
	lang: string;
	/** Path without the language prefix, as the pages know it. */
	path: string;
	/** Two-letter country of the visitor, or "" when unknown. */
	country: string;
	/** Currency shown next to baht prices on a first visit. */
	currency: string;
}

declare global {
	// eslint-disable-next-line @typescript-eslint/no-namespace
	namespace App {
		interface Locals {
			site?: SiteLocals;
		}
	}
}

export interface SiteCtx extends SiteLocals {
	info: Lang;
	/** Translates an English text into the page's language. */
	tr: Tr;
	/** Turns a site path ("/pricing") into this language's address ("/th/pricing"). */
	href: (path: string) => string;
}

/** Call in any component: `const { tr, href } = site(Astro);` */
export function site(astro: { locals: App.Locals }): SiteCtx {
	const s = astro.locals.site ?? { lang: DEFAULT_LANG, path: "/", country: "", currency: "USD" };
	return {
		...s,
		info: langOf(s.lang),
		tr: translator(s.lang),
		href: (path) => localPath(s.lang, path),
	};
}
