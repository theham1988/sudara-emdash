/**
 * Languages of the site.
 *
 * English is the source. Every piece of copy is written once, in English, in the components and in
 * content.ts, and passed through tr(). A translation file (src/site/i18n/<code>.json) maps the exact
 * English text to its translation. A text with no translation is shown in English, so a copy change
 * never breaks a page: it only shows English for that sentence until the translation is added.
 * `node scripts/i18n-check.mjs` lists what is missing or no longer used in each language.
 *
 * A language is live as soon as its file exists and is not empty. To add one: add it to ALL below
 * and add its file.
 *
 * URLs: English has no prefix (/pricing). Every other language has its code first (/th/pricing).
 */

export interface Lang {
	/** URL prefix and file name. */
	code: string;
	/** Value of the lang attribute and of hreflang. */
	tag: string;
	/** Name in the language itself, for the switch. */
	name: string;
	/** Two or three characters, for the switch on a phone. */
	short: string;
	/** Locale for dates. */
	locale: string;
}

const ALL: Lang[] = [
	{ code: "en", short: "EN", tag: "en", name: "English", locale: "en-GB" },
	{ code: "th", short: "TH", tag: "th", name: "ไทย", locale: "th-TH-u-ca-gregory" },
	{ code: "zh", short: "简", tag: "zh-Hans", name: "简体中文", locale: "zh-CN" },
	{ code: "zh-hant", short: "繁", tag: "zh-Hant", name: "繁體中文", locale: "zh-HK" },
	{ code: "ru", short: "RU", tag: "ru", name: "Русский", locale: "ru-RU" },
	{ code: "fr", short: "FR", tag: "fr", name: "Français", locale: "fr-FR" },
	{ code: "de", short: "DE", tag: "de", name: "Deutsch", locale: "de-DE" },
];

const files = import.meta.glob<Record<string, string>>("./i18n/*.json", { eager: true, import: "default" });
const DICT: Record<string, Record<string, string>> = {};
for (const [file, dict] of Object.entries(files)) {
	const code = file.replace(/^.*\/([^/]+)\.json$/, "$1");
	// source.json and todo.<code>.json are work files of scripts/i18n-check.mjs, not languages.
	if (ALL.some((l) => l.code === code) && !Array.isArray(dict) && Object.keys(dict).length) DICT[code] = dict;
}

/** English plus every language that has a translation file. */
export const LANGS: Lang[] = ALL.filter((l) => l.code === "en" || DICT[l.code]);
export const DEFAULT_LANG = "en";
export const isLang = (code: string) => LANGS.some((l) => l.code === code);
export const langOf = (code: string): Lang => LANGS.find((l) => l.code === code) ?? LANGS[0];

/** Every English text the pages have asked for since this process started. Read by the i18n check. */
export const USED = new Set<string>();

export type Tr = (text: string, vars?: Record<string, string | number>) => string;

/** Returns the translator for one language. {name} markers are filled from vars after translation. */
export function translator(lang: string): Tr {
	const dict = DICT[lang];
	return (text, vars) => {
		USED.add(text);
		// "Home##table column": the part after ## tells the translator which meaning, and is never shown.
		let out = (dict && dict[text]) || text.split("##")[0];
		if (vars) for (const [k, v] of Object.entries(vars)) out = out.replaceAll(`{${k}}`, String(v));
		return out;
	};
}

/** What the i18n check reads: the English texts in use, and per language what is missing or unused. */
export function report() {
	const used = [...USED].sort();
	const langs: Record<string, { missing: string[]; unused: string[] }> = {};
	for (const [code, dict] of Object.entries(DICT)) {
		langs[code] = {
			missing: used.filter((s) => !dict[s]),
			unused: Object.keys(dict).filter((s) => !USED.has(s)),
		};
	}
	return { used, langs };
}

/** "/pricing" in Thai is "/th/pricing". Anchors and query strings are kept. */
export function localPath(lang: string, path: string): string {
	if (lang === DEFAULT_LANG || !path.startsWith("/")) return path;
	return path === "/" ? `/${lang}/` : `/${lang}${path}`;
}

/** Splits "/th/pricing" into the language and the path the pages know ("/pricing"). */
export function splitPath(pathname: string): { lang: string; path: string; prefixed: boolean } {
	const m = pathname.match(/^\/([a-z]{2}(?:-[a-z]{2,4})?)(\/.*)?$/);
	if (m && m[1] !== DEFAULT_LANG && isLang(m[1])) return { lang: m[1], path: m[2] || "/", prefixed: true };
	return { lang: DEFAULT_LANG, path: pathname, prefixed: false };
}

/** Countries where Traditional Chinese is the written form. */
const HANT = new Set(["HK", "TW", "MO"]);
/** Used only when the browser sends no usable language. */
const COUNTRY_LANG: Record<string, string> = {
	TH: "th",
	CN: "zh",
	HK: "zh-hant",
	TW: "zh-hant",
	MO: "zh-hant",
	RU: "ru",
	BY: "ru",
	KZ: "ru",
	FR: "fr",
	DE: "de",
	AT: "de",
};

/**
 * Picks the language for a first visit.
 *
 * The browser's language list decides, in the visitor's own order of preference, because it says
 * what the person reads: a British visitor in Phuket gets English, not Thai. The country settles
 * what the browser leaves open (which Chinese script) and stands in when the browser sends nothing.
 */
export function detectLang(acceptLanguage: string | null, country: string): string {
	const wanted = (acceptLanguage || "")
		.split(",")
		.map((part) => {
			const [tag, q] = part.trim().split(";q=");
			return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
		})
		.filter((x) => x.tag && x.tag !== "*" && x.q > 0)
		.sort((a, b) => b.q - a.q);
	for (const { tag } of wanted) {
		const base = tag.split("-")[0];
		if (base === "zh") {
			const hant = /hant|-(hk|tw|mo)\b/.test(tag) || (!/hans|-(cn|sg)\b/.test(tag) && HANT.has(country));
			const pick = hant ? "zh-hant" : "zh";
			if (isLang(pick)) return pick;
			if (isLang("zh")) return "zh";
			continue;
		}
		if (isLang(base)) return base;
	}
	if (!wanted.length) {
		const byCountry = COUNTRY_LANG[country];
		if (byCountry && isLang(byCountry)) return byCountry;
	}
	return DEFAULT_LANG;
}
