// Phone check, run before every deploy (`pnpm run check:mobile`, chained into `pnpm run deploy`).
//
// Opens every page of the site in a phone-sized Chrome with reduced motion OFF, swipes down the
// page in big jumps the way a thumb does, and fails if
//   - anything directly inside a `main > section` that is on screen is still invisible (opacity 0), or
//   - the page scrolls sideways.
//
// Why: sections reveal on scroll. Twice the reveal left every section blank on real phones and it
// still reached staging, because the preview browser used for checks reports "reduce motion" and
// shows everything at once.
//
// Usage:
//   node scripts/check-mobile.mjs                 starts `astro dev` itself if nothing answers on :4321
//   node scripts/check-mobile.mjs https://...     checks that address instead (staging, live)
//
// Needs Google Chrome installed (playwright-core drives it; no browser download).
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { chromium } from "playwright-core";

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const BASE = (process.argv[2] || "http://localhost:4321").replace(/\/$/, "");
const FALLBACK_ROUTES = ["/", "/pricing", "/leasehold", "/phuket-condos-for-sale"];
// The browser asks for English, so English addresses are not redirected to another language.
const LOCALE = "en-GB";
const PHONE = { width: 390, height: 844 };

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

async function routes() {
	try {
		const xml = await (await fetch(BASE + "/sitemap.xml")).text();
		const found = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
		if (found.length) return [...new Set(found)];
	} catch {
		// fall through
	}
	console.log("  (no sitemap, using the fallback route list)");
	return FALLBACK_ROUTES;
}

// Runs in the page. Returns the on-screen section children that are invisible.
function hiddenOnScreen() {
	const h = window.innerHeight;
	const out = [];
	for (const sec of document.querySelectorAll("main > section")) {
		for (const el of sec.children) {
			const r = el.getBoundingClientRect();
			if (r.height < 2 || r.width < 2 || r.bottom <= 0 || r.top >= h) continue;
			const cs = getComputedStyle(el);
			if (cs.display === "none" || cs.visibility === "hidden") continue;
			if (Number(cs.opacity) === 0) {
				out.push(`section.${sec.className.split(" ").join(".")} > ${el.tagName.toLowerCase()}${el.className ? "." + String(el.className).split(" ").join(".") : ""}`);
			}
		}
	}
	return out;
}

async function checkRoute(context, route) {
	const page = await context.newPage();
	const problems = new Set();
	// ?cc=GB: seen as a visitor from the United Kingdom, so every baht price also carries a converted
	// figure. That is the widest a price gets, which is what can push a phone layout sideways.
	const res = await page.goto(BASE + route + "?cc=GB", { waitUntil: "load", timeout: 60000 });
	if (!res || res.status() >= 400) {
		await page.close();
		return [`HTTP ${res ? res.status() : "no response"}`];
	}
	await page.waitForTimeout(800);
	const total = await page.evaluate(() => document.documentElement.scrollHeight);
	// Thumb swipes: two and a half screens at a time, half a second between them.
	for (let y = 0; y < total + PHONE.height; y += Math.round(PHONE.height * 2.5)) {
		await page.evaluate((top) => window.scrollTo(0, top), y);
		await page.waitForTimeout(500);
		for (const p of await page.evaluate(hiddenOnScreen)) problems.add(`invisible at scroll ${y}px: ${p}`);
	}
	const wide = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
	if (wide > 1) problems.add(`page scrolls sideways by ${wide}px`);
	const reduced = await page.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches);
	if (reduced) problems.add("browser reports reduced motion: this check proves nothing");
	await page.close();
	return [...problems];
}

let dev = null;
let browser = null;
let failed = 0;
try {
	if (!(await answers(BASE + "/robots.txt"))) {
		if (process.argv[2]) throw new Error(BASE + " does not answer");
		console.log("Starting astro dev...");
		dev = await startDev();
	}
	browser = await chromium.launch({ channel: "chrome", headless: true });
	const context = await browser.newContext({
		viewport: PHONE,
		deviceScaleFactor: 2,
		isMobile: true,
		hasTouch: true,
		reducedMotion: "no-preference",
		locale: LOCALE,
		userAgent:
			"Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36",
	});
	const list = await routes();
	console.log(`Phone check on ${BASE}, ${list.length} pages, ${PHONE.width}x${PHONE.height}, reduced motion off`);
	// Four pages at a time: every page exists once per language, so the list is long.
	const queue = [...list];
	await Promise.all(
		Array.from({ length: 4 }, async () => {
			for (let route = queue.shift(); route; route = queue.shift()) {
				const problems = await checkRoute(context, route);
				if (problems.length) {
					failed += 1;
					console.log([`FAIL ${route}`, ...problems.map((p) => `     ${p}`)].join("\n"));
				} else {
					console.log(`ok   ${route}`);
				}
			}
		}),
	);
} catch (e) {
	failed += 1;
	console.error("Phone check could not run: " + (e && e.message ? e.message : e));
} finally {
	if (browser) await browser.close();
	if (dev) dev.kill();
}
if (failed) {
	console.error(`\nPhone check FAILED on ${failed} page(s). Not safe to deploy.`);
	process.exit(1);
}
console.log("\nPhone check passed.");
