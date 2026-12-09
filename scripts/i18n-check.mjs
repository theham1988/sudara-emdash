// Translation check (`pnpm run check:i18n`, chained into `pnpm run deploy`).
//
// The site's copy is written once, in English. Each other language has a file,
// src/site/i18n/<code>.json, that maps the exact English text to its translation. A text with no
// translation is shown in English. This script opens every page once, asks the site which English
// texts it used, and then
//   - writes them to src/site/i18n/source.json (the list a translator works from),
//   - prints, per language, how many texts have no translation yet and how many translations are
//     no longer used by any page,
//   - writes the missing ones to src/site/i18n/todo.<code>.json, ready to be translated and merged
//     into <code>.json.
//
// It never stops a deploy: a missing translation only means that sentence shows in English.
// Pass --strict to make it fail when anything is missing. Pass --prune to delete unused entries.
//
// Usage:
//   node scripts/i18n-check.mjs                 starts `astro dev` itself if nothing answers on :4321
//   node scripts/i18n-check.mjs http://...      checks that address instead
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const DIR = path.join(ROOT, "src", "site", "i18n");
const args = process.argv.slice(2);
const STRICT = args.includes("--strict");
const PRUNE = args.includes("--prune");
const given = args.find((a) => /^https?:/.test(a));
const BASE = (given || "http://localhost:4321").replace(/\/$/, "");

async function answers(url) {
	try {
		const r = await fetch(url, { redirect: "manual", signal: AbortSignal.timeout(30000) });
		return r.status < 500;
	} catch {
		return false;
	}
}
async function startDev() {
	const astro = path.join(ROOT, "node_modules", "astro", "bin", "astro.mjs");
	const child = spawn(process.execPath, [astro, "dev", "--port", "4321"], { cwd: ROOT, stdio: "ignore" });
	for (let i = 0; i < 90; i += 1) {
		await new Promise((r) => setTimeout(r, 1000));
		if (child.exitCode !== null) throw new Error("astro dev stopped before it answered");
		if (await answers(BASE + "/robots.txt")) return child;
	}
	child.kill();
	throw new Error("astro dev did not answer on " + BASE + " within 90 s");
}

let dev = null;
let missingTotal = 0;
let broken = 0;
try {
	if (!(await answers(BASE + "/robots.txt"))) {
		if (given) throw new Error(BASE + " does not answer");
		console.log("Starting astro dev...");
		dev = await startDev();
	}
	const xml = await (await fetch(BASE + "/sitemap.xml")).text();
	const routes = [...new Set([...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname))];
	routes.push("/this-page-does-not-exist");
	// A crawler's user agent, so English addresses are not redirected to another language.
	for (const route of routes) {
		const r = await fetch(BASE + route, {
			headers: { "User-Agent": "i18n-check bot" },
			redirect: "manual",
			signal: AbortSignal.timeout(90000),
		});
		if (r.status >= 500) throw new Error(`${route} answered ${r.status}`);
		await r.arrayBuffer();
	}
	const report = await (await fetch(BASE + "/i18n-report.json")).json();
	fs.writeFileSync(path.join(DIR, "source.json"), JSON.stringify(report.used, null, "\t") + "\n");
	console.log(`Translation check on ${BASE}: ${routes.length} pages, ${report.used.length} English texts in use`);
	for (const f of fs.readdirSync(DIR)) if (/^todo\..+\.json$/.test(f)) fs.unlinkSync(path.join(DIR, f));
	for (const [code, r] of Object.entries(report.langs)) {
		missingTotal += r.missing.length;
		console.log(`${r.missing.length ? "TODO" : "ok  "} ${code}: ${r.missing.length} missing, ${r.unused.length} unused`);
		if (r.missing.length) {
			const todo = Object.fromEntries(r.missing.map((s) => [s, ""]));
			fs.writeFileSync(path.join(DIR, `todo.${code}.json`), JSON.stringify(todo, null, "\t") + "\n");
			console.log(`     to translate: src/site/i18n/todo.${code}.json`);
		}
		if (PRUNE && r.unused.length) {
			const file = path.join(DIR, `${code}.json`);
			const dict = JSON.parse(fs.readFileSync(file, "utf8"));
			for (const s of r.unused) delete dict[s];
			fs.writeFileSync(file, JSON.stringify(dict, null, "\t") + "\n");
			console.log(`     removed ${r.unused.length} unused entries from src/site/i18n/${code}.json`);
		}
	}
	// Translations that would break a page: a {marker} or a "THB 1,234" amount that differs from the
	// English, or punctuation the house style bans. These do stop a deploy.
	const marks = (s) => (s.match(/\{[a-z]+\}/g) || []).sort().join(" ");
	const amounts = (s) => (s.match(/THB\s?(?:(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?M?|\{[a-z]+\})/g) || []).map((x) => x.replace(/\s/g, "")).sort().join(" ");
	for (const code of Object.keys(report.langs)) {
		const dict = JSON.parse(fs.readFileSync(path.join(DIR, `${code}.json`), "utf8"));
		for (const [en, tx] of Object.entries(dict)) {
			const why = [];
			if (marks(en) !== marks(tx)) why.push(`markers differ (${marks(en) || "none"} / ${marks(tx) || "none"})`);
			if (amounts(en) !== amounts(tx)) why.push(`baht amounts differ (${amounts(en) || "none"} / ${amounts(tx) || "none"})`);
			if (/[—‘’“”]/.test(tx)) why.push("em dash or curly quote");
			if (/^\s|\s$/.test(tx) && !/^\s|\s$/.test(en)) why.push("space at the start or end");
			if (why.length) {
				broken += 1;
				console.log(`BROKEN ${code}: "${en.slice(0, 70)}": ${why.join("; ")}`);
			}
		}
	}
} catch (e) {
	console.error("Translation check could not run: " + (e && e.message ? e.message : e));
	if (STRICT) process.exitCode = 1;
} finally {
	if (dev) dev.kill();
}
if (broken) {
	console.error(`\n${broken} translation(s) are broken. Not safe to deploy.`);
	process.exit(1);
}
if (missingTotal && STRICT) {
	console.error("\nTranslations are missing. Not deploying (--strict).");
	process.exit(1);
}
if (missingTotal) console.log("\nMissing translations show in English until they are added.");
