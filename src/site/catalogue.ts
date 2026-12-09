import snapshot from "./catalogue.snapshot.json";

/**
 * Sudara's live price list. sudaraphuket.com/pricing is an iframe of sales.sudaraphuket.com/pricing,
 * which reads this public JSON. We read the same JSON on the server, so prices and availability on
 * this site are never typed in by hand. If the call fails, the snapshot in this folder is used and
 * the page says which date it is from.
 */
const SOURCE = "https://sales.sudaraphuket.com/api/pricing/public/catalogue";
const TTL_MS = 10 * 60 * 1000;
const TIMEOUT_MS = 3500;

interface RawUnit {
	building_label: string;
	floor: string;
	unit_number: number;
	bedroom: string;
	bathroom: string;
	saleable_area: number;
	leasehold_price: number | null;
	freehold_price: number | null;
	type_view: string;
	sold_status: string;
	furniture_price: number | null;
	houseware_price: number | null;
	reservation_fee: number | null;
}
interface RawCatalogue {
	terms?: { camMonthlyRate?: number; sinkingFundRate?: number };
	result: RawUnit[];
}

export interface Unit {
	/** Residence number as buyers see it, for example C101. */
	code: string;
	block: string;
	floor: string;
	beds: number;
	baths: number;
	sqm: number;
	leasehold: number;
	freehold: number | null;
	type: string;
	furniture: number;
	houseware: number;
}
export interface BedroomSummary {
	beds: number;
	count: number;
	minSqm: number;
	maxSqm: number;
	from: number;
	/** Freehold reference price of the cheapest residence, when Sudara lists one. */
	fromFreehold: number | null;
	cheapest: Unit;
}
export interface Catalogue {
	live: boolean;
	/** ISO date the figures were read. */
	asOf: string;
	total: number;
	sold: number;
	available: Unit[];
	byBeds: BedroomSummary[];
	from: number;
	/** Whole-number percentage the leasehold price sits below the freehold price. */
	discountPct: number;
	/** THB per sqm per month. */
	cam: number;
	/** THB per sqm, once. */
	sinking: number;
	reservation: number;
	/** Lease registration and stamp duty, as a share of the price. */
	registrationRate: number;
}

const TYPE_LABEL: Record<string, string> = {
	Garden: "Garden view",
	Pool: "Pool view",
	"Private Garden": "Private garden",
	"Priv. Gdn + Plunge Pool": "Private garden and plunge pool",
	"Priv. Gdn + Pool View": "Private garden, pool view",
	"2 Bedroom Type C Special": "Type C Special",
};
const FLOOR_ORDER = ["Ground", "2nd", "3rd", "4th", "5th", "6th", "7th"];

function build(raw: RawCatalogue, live: boolean, asOf: string): Catalogue {
	const units = raw.result;
	const available: Unit[] = units
		.filter((u) => u.sold_status === "available" && u.leasehold_price)
		.map((u) => ({
			code: `${u.building_label}${u.unit_number}`,
			block: u.building_label,
			floor: u.floor,
			beds: Number(u.bedroom),
			baths: Number(u.bathroom),
			sqm: Number(u.saleable_area),
			leasehold: Number(u.leasehold_price),
			freehold: u.freehold_price ? Number(u.freehold_price) : null,
			type: TYPE_LABEL[u.type_view] ?? u.type_view,
			furniture: Number(u.furniture_price ?? 0),
			houseware: Number(u.houseware_price ?? 0),
		}))
		.sort(
			(a, b) =>
				a.beds - b.beds ||
				a.leasehold - b.leasehold ||
				a.block.localeCompare(b.block) ||
				FLOOR_ORDER.indexOf(a.floor) - FLOOR_ORDER.indexOf(b.floor),
		);

	const byBeds: BedroomSummary[] = [1, 2, 3]
		.map((beds) => {
			const list = available.filter((u) => u.beds === beds);
			if (!list.length) return null;
			const cheapest = list[0];
			return {
				beds,
				count: list.length,
				minSqm: Math.min(...list.map((u) => u.sqm)),
				maxSqm: Math.max(...list.map((u) => u.sqm)),
				from: cheapest.leasehold,
				fromFreehold: cheapest.freehold,
				cheapest,
			};
		})
		.filter((b): b is BedroomSummary => b !== null);

	const ratios = available
		.filter((u) => u.freehold)
		.map((u) => 1 - u.leasehold / (u.freehold as number))
		.sort((a, b) => a - b);
	const median = ratios.length ? ratios[Math.floor(ratios.length / 2)] : 0.13;

	return {
		live,
		asOf,
		total: units.length,
		sold: units.filter((u) => u.sold_status !== "available").length,
		available,
		byBeds,
		from: available.length ? Math.min(...available.map((u) => u.leasehold)) : 0,
		discountPct: Math.floor(median * 100),
		cam: raw.terms?.camMonthlyRate ?? 95,
		sinking: raw.terms?.sinkingFundRate ?? 700,
		reservation: Number(units.find((u) => u.reservation_fee)?.reservation_fee ?? 200000),
		registrationRate: 0.011,
	};
}

let memo: { at: number; data: Catalogue } | null = null;

export async function getCatalogue(): Promise<Catalogue> {
	if (memo && Date.now() - memo.at < TTL_MS) return memo.data;
	try {
		const res = await fetch(SOURCE, {
			headers: { Accept: "application/json" },
			signal: AbortSignal.timeout(TIMEOUT_MS),
		});
		if (!res.ok) throw new Error(`catalogue ${res.status}`);
		const raw = (await res.json()) as RawCatalogue;
		if (!Array.isArray(raw.result) || raw.result.length < 50) throw new Error("catalogue shape");
		const data = build(raw, true, new Date().toISOString().slice(0, 10));
		if (!data.available.length) throw new Error("catalogue empty");
		memo = { at: Date.now(), data };
		return data;
	} catch (err) {
		console.warn("Live price list unavailable, using snapshot:", err);
		// Keep a stale live copy over the bundled snapshot when there is one.
		if (memo) return memo.data;
		return build(snapshot as RawCatalogue, false, (snapshot as { snapshotDate: string }).snapshotDate);
	}
}

/** 12139628 -> "12.14M" */
export const thbM = (n: number) => `${(n / 1e6).toFixed(2)}M`;
/** 12139628 -> "12,139,628" */
export const thb = (n: number) => Math.round(n).toLocaleString("en-US");
/** "2026-12-09" -> "9 December 2026" */
export const longDate = (iso: string, locale = "en-GB") =>
	new Date(`${iso}T00:00:00Z`).toLocaleDateString(locale, {
		day: "numeric",
		month: "long",
		year: "numeric",
		timeZone: "UTC",
	});

/** One-off and yearly costs on top of the price of one residence. */
export function extras(u: Unit, c: Catalogue) {
	const registration = Math.round(u.leasehold * c.registrationRate);
	const sinkingFund = u.sqm * c.sinking;
	return {
		registration,
		sinkingFund,
		once: registration + sinkingFund,
		camMonthly: u.sqm * c.cam,
		camYearly: u.sqm * c.cam * 12,
	};
}

/** Fills {n}, {total}, {sold}, {from} and {pct} in copy with figures from the live price list. */
export function fill(text: string, c: Catalogue): string {
	return text
		.replaceAll("{n}", String(c.available.length))
		.replaceAll("{total}", String(c.total))
		.replaceAll("{sold}", String(c.sold))
		.replaceAll("{from}", thbM(c.from))
		.replaceAll("{pct}", String(c.discountPct));
}
