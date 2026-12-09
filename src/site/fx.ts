import snapshot from "./rates.snapshot.json";

/**
 * Exchange rates for showing prices in the visitor's currency, next to the Thai baht price.
 *
 * Source: the European Central Bank's daily reference rates, read through the free Frankfurter API
 * (no key). The ECB publishes once per working day at about 16:00 Central European Time, so the
 * rates are read at most once every six hours per running copy of the Worker and kept in memory.
 * If the call fails, the last rates read are kept; with none, the snapshot in this folder is used.
 * The page always shows the date of the rates it used.
 *
 * Converted figures are a guide. Sudara prices, invoices and contracts are in Thai baht.
 */
const SOURCE = "https://api.frankfurter.dev/v1/latest?base=THB";
const TTL_MS = 6 * 60 * 60 * 1000;
const TIMEOUT_MS = 2500;

/** Currencies offered in the switch, in menu order. THB means "no conversion". */
export const CURRENCIES = [
	"THB",
	"USD",
	"EUR",
	"GBP",
	"AUD",
	"SGD",
	"HKD",
	"CNY",
	"INR",
	"MYR",
	"AED",
	"CHF",
	"CAD",
	"NZD",
	"JPY",
	"KRW",
] as const;
export type Currency = (typeof CURRENCIES)[number];

/** Currencies pegged to the US dollar that the ECB does not publish: units per 1 USD. */
const USD_PEGS: Record<string, number> = { AED: 3.6725 };

export interface Rates {
	/** ISO date of the rates. */
	date: string;
	live: boolean;
	/** Units of each currency per 1 THB. */
	per: Record<string, number>;
}

function build(raw: { date: string; rates: Record<string, number> }, live: boolean): Rates {
	const per: Record<string, number> = {};
	for (const code of CURRENCIES) {
		if (code === "THB") continue;
		const rate = raw.rates[code] ?? (USD_PEGS[code] && raw.rates.USD ? raw.rates.USD * USD_PEGS[code] : 0);
		if (rate > 0) per[code] = rate;
	}
	return { date: raw.date, live, per };
}

let memo: { at: number; data: Rates } | null = null;

export async function getRates(): Promise<Rates> {
	if (memo && Date.now() - memo.at < TTL_MS) return memo.data;
	try {
		const res = await fetch(SOURCE, { headers: { Accept: "application/json" }, signal: AbortSignal.timeout(TIMEOUT_MS) });
		if (!res.ok) throw new Error(`rates ${res.status}`);
		const raw = (await res.json()) as { date: string; rates: Record<string, number> };
		if (!raw.rates || !(raw.rates.USD > 0) || !(raw.rates.EUR > 0)) throw new Error("rates shape");
		const data = build(raw, true);
		memo = { at: Date.now(), data };
		return data;
	} catch (err) {
		console.warn("Live exchange rates unavailable:", err);
		if (memo) {
			// Do not ask again on every request while the source is down.
			memo.at = Date.now() - TTL_MS + 10 * 60 * 1000;
			return memo.data;
		}
		const data = build(snapshot, false);
		memo = { at: Date.now() - TTL_MS + 10 * 60 * 1000, data };
		return data;
	}
}

const EURO = "AD AT BE CY DE EE ES FI FR GR HR IE IT LT LU LV MC MT NL PT SI SK SM VA BG".split(" ");
const BY_COUNTRY: Record<string, Currency> = {
	TH: "THB",
	US: "USD",
	GB: "GBP",
	AU: "AUD",
	SG: "SGD",
	HK: "HKD",
	MO: "HKD",
	CN: "CNY",
	IN: "INR",
	MY: "MYR",
	AE: "AED",
	CH: "CHF",
	LI: "CHF",
	CA: "CAD",
	NZ: "NZD",
	JP: "JPY",
	KR: "KRW",
};

/** The currency shown on a first visit from a country. Anywhere not listed sees US dollars. */
export function currencyFor(country: string): Currency {
	if (EURO.includes(country)) return "EUR";
	return BY_COUNTRY[country] ?? "USD";
}

export const isCurrency = (code: string): code is Currency => (CURRENCIES as readonly string[]).includes(code);
