/**
 * Everything the site says that is not a live price.
 *
 * Sources: Sudara's proposal FAQ (November 2026) for lease terms, fees and dates; the Sudara sales
 * kit for the project facts; the live price list (catalogue.ts) for prices and availability.
 * Rental income is never promised and no yield figure is published.
 *
 * To add a page for a new keyword theme, add one object to LANDINGS. It is live at /<slug>.
 *
 * All copy here is English. Components pass it through tr() (see i18n.ts), which looks the exact
 * English text up in src/site/i18n/<language>.json. After changing copy, run
 * `node scripts/i18n-check.mjs` to see which translations need redoing. Keep "THB 1,234" amounts
 * written exactly like that: the currency conversion finds them by that pattern.
 */

export const SITE = {
	origin: "https://invest.sudaraphuket.com",
	name: "Sudara Residences Phuket",
	company: "Princess Villa Co., Ltd.",
	gtmId: "GTM-MZSVLZCD",
	privacyUrl: "https://www.sudaraphuket.com/privacy",
	mainSite: "https://www.sudaraphuket.com",
	gallery: "20/7 Moo 5, Soi Cherngthalay 14, Cherngtalay, Thalang, Phuket 83110",
	galleryHours: "10:00 to 18:00 daily",
	handover: "Q3 2027",
	construction: "Q1 2027",
	factsAsAt: "November 2026",
};

const IMG = "https://images.squarespace-cdn.com/content/v1/68e36d5936b33234317fff88";
export const MEDIA = {
	logo: `${IMG}/909969a9-19e4-4d2b-8951-46211da00eec/Beige%402x.png`,
	heroVideo: "https://pub-d1843d724c40433599aa0d186d661a4b.r2.dev/Sudara/sudara_hero.mp4",
	poolAerial: `${IMG}/042f45d6-1b5b-4327-a0c3-8e9de7e42183/7-Pool_aerial-45-HD_r.jpg`,
	clubhouse: `${IMG}/c71f5179-6fd5-4f3e-aa33-26a933314afe/14-ClubHouse-HD_r.jpg`,
	balcony: `${IMG}/f3f3a5c2-159c-4dac-91e0-3df618eed981/15-view+Balcony.jpg`,
	cabana: `${IMG}/d7ddf691-2196-418f-8fee-b21e4ffc9d57/9-Cabana_Pool_Clubhouse-HD.jpg`,
	poolSeating: `${IMG}/1c8f7cdb-a8c3-4419-817c-42a6f3c2e66f/8-Pool_Seating_on_water_view-HD.jpg`,
	aerial: `${IMG}/1764541833771-0OWPLSVWGT7OTAA11HSJ/01+Sudara+Aerial.png`,
	zeman: `${IMG}/256e5a2e-91eb-4455-8040-e514ccd816b9/dr-allan-zeman.webp`,
	living: `${IMG}/4b3c63d5-37a6-4325-871b-0d028ecc58e7/1.+Living+Room.jpg`,
	livingWide: `${IMG}/d7eabc6e-2d82-4b5e-94ef-17ada7598b10/1a.+Living+Room.jpg`,
	master: `${IMG}/b22ac903-676c-458a-a06a-39015a9d8850/3a.+Master+Bedroom.jpg`,
	kitchen: `${IMG}/ad780a82-df4b-449e-ab58-a187cbc16967/2.+Kitchen+Detail.jpg`,
	terrace: `${IMG}/e5fe628a-1138-4bc7-a6aa-2f7b2281ada3/5.+Terrace.jpg`,
	twin: `${IMG}/f1b9e273-aad1-43a4-bb06-60ec1c63750a/6.+Twin+Bedroom.jpg`,
	bathroom: `${IMG}/f0a11c8c-e473-4d0f-9303-21a5926a8028/4.+Master+Bedroom+Bathroom.jpg`,
};
/** Squarespace image CDN resizes on request. */
export const img = (url: string, width: number) => `${url}?format=${width}w`;

export const GALLERY = [
	{ src: MEDIA.living, alt: "Living and dining room opening to a garden terrace", cap: "Living room, two-bedroom residence" },
	{ src: MEDIA.master, alt: "Master bedroom with full-height glass doors", cap: "Master bedroom" },
	{ src: MEDIA.kitchen, alt: "Kitchen with stone worktop", cap: "Kitchen" },
	{ src: MEDIA.terrace, alt: "Covered terrace with dining table", cap: "Terrace" },
	{ src: MEDIA.twin, alt: "Second bedroom with twin beds", cap: "Second bedroom" },
	{ src: MEDIA.bathroom, alt: "Master bathroom", cap: "Master bathroom" },
];

export const FILMS = {
	walkthrough: { id: "v0aJBnKVSSY", title: "Walk through a two-bedroom residence", note: "Filmed in the show residence at the sales gallery" },
	flythrough: { id: "0jKCPPTyNUw", title: "Fly through the estate", note: "Pool, pavilion and gardens" },
	zeman: { id: "Pk6ooVaY4d0", title: "Dr. Allan Zeman on Sudara", note: "The developer in his own words" },
	construction: { id: "1d20QnnzwaI", title: "Construction update", note: "Filmed on site" },
};

export const PROOF = [
	["Best Luxury Condo Development (Phuket)", "PropertyGuru Thailand 2024"],
	["Best Sustainable Residential Development, Thailand", "Asia Pacific Property Awards 2026-2027"],
	["Managed by Andara Resort and Villas", "a Michelin Key hotel"],
	["Led by Dr. Allan Zeman", "Lan Kwai Fong Group"],
];

export const DISTANCES = [
	["Bangtao Beach", "500 m"],
	["Beach clubs", "4 min"],
	["Bangkok Hospital clinic", "5 min"],
	["Boat Avenue and Porto de Phuket", "6 min"],
	["Laguna Golf Club", "7 min"],
	["Blue Tree water park", "10 min"],
	["HeadStart International School", "14 min"],
	["Phuket International Airport", "30 min"],
];

export interface Faq {
	q: string;
	/** Plain text. The first sentence is shown in bold when lead is true. */
	a: string;
	lead?: boolean;
}

/** Shared answers. {pct}, {n}, {total} are filled from the live price list. */
export const FAQS: Record<string, Faq> = {
	why: {
		q: "Why leasehold?",
		a: "Because it costs less and is simpler for an overseas buyer. The leasehold price is {pct}% below the freehold price of the same residence, it is registered in your own name with no foreign quota to wait for, registration costs 1.1%, and you can sell or transfer it. You get the same residence, the same management and the same rental programme.",
	},
	own: {
		q: "What exactly do I own?",
		a: "A registered lease of 30 years, renewable for 30 more. It is registered at the Land Office, so your rights are recognised by the Thai authorities. Registration follows about 90 days after full payment.",
		lead: true,
	},
	freehold: {
		q: "Can I buy freehold instead?",
		a: "Not in Phase 1. Thai law lets foreign buyers hold at most 49% of a condominium's unit area freehold, and that allocation at Sudara is taken. The {n} residences still available are sold on a registered, renewable lease, at {pct}% below the freehold price.",
		lead: true,
	},
	after30: {
		q: "What happens after the first 30 years?",
		a: "The lease is renewable for 30 more. The term and the renewal are written into the agreement, which Sudara's lawyer sends for your own lawyer to review before you sign.",
		lead: true,
	},
	sell: {
		q: "Can I sell it later?",
		a: "Yes. You can sell or transfer the lease, with a 1.1% transfer fee. You can also rent it out yourself for stays of a month or longer, directly or through any agent.",
		lead: true,
	},
	costs: {
		q: "What do I pay on top of the price?",
		a: "Lease registration and stamp duty of 1.1%, once. A sinking fund of THB 700 per sqm, once. A common area fee of THB 95 per sqm a month, billed yearly, which follows actual running costs and may change.",
		lead: true,
	},
	income: {
		q: "Can it earn income while I am away?",
		a: "Optionally, through Sudara Rentals. Income is not guaranteed. Sudara Rentals, run by Andara, keeps a 15% fee on rental income and pays out every six months. To join you need the furniture and houseware packages. Non-resident owners pay 15% withholding tax on rental income.",
		lead: true,
	},
	reserve: {
		q: "What does reserving commit me to?",
		a: "THB 200,000, credited to your price. It is non-refundable if you decide not to go ahead, unless Sudara fails due diligence.",
		lead: true,
	},
	remote: {
		q: "Can I buy without visiting?",
		a: "Yes. You see the residence on a live video call, sign by DocuSign and pay by bank transfer. The sales gallery in Bangtao is open 10:00 to 18:00 daily if you do visit.",
	},
	finished: {
		q: "When will it be finished?",
		a: "Handover is expected in Q3 2027. Main construction is expected to complete in Q1 2027. Each residence has a five-year structural and two-year non-structural warranty.",
		lead: true,
	},
	finance: {
		q: "Can I get a mortgage?",
		a: "Sudara does not provide financing. Foreign buyers may be able to arrange it through their own bank, so ask yours before you reserve. The payment schedule spreads the price across construction: 45% falls due only at completion and handover.",
	},
	furnished: {
		q: "Does it come furnished?",
		a: "The price includes built-in wardrobes, cabinets and the kitchen. The furniture and houseware packages are optional and make the residence ready to move into. They are required if you join Sudara Rentals.",
	},
	manage: {
		q: "Who looks after it when I am not there?",
		a: "The Andara team. They manage the estate and the concierge, and optional in-residence management starts at about THB 5,500 a month.",
		lead: true,
	},
};

export type SectionId =
	| "avail"
	| "own"
	| "income"
	| "inside"
	| "films"
	| "estate"
	| "loc"
	| "team"
	| "build"
	| "buy";

export interface Landing {
	slug: string;
	/** Short name of the page, for the footer menu and the breadcrumb. */
	crumb: string;
	/** Sent with every lead as `variant`, and to GTM. */
	variant: string;
	/** Google Ads ad group this page serves, for the people maintaining the account. */
	adGroup: string;
	title: string;
	description: string;
	h1: string;
	/** {n}, {total}, {from}, {pct} are filled from the live price list. */
	sub: string;
	/** Which purpose pill starts selected. Empty = the visitor must choose. */
	purpose: "" | "Living Here" | "Holiday Home" | "Investment" | "Both";
	cta: string;
	formTitle: string;
	formNote: string;
	submit: string;
	success: string;
	/** The part that answers the search: shown straight after the awards bar. */
	intro: { h2: string; lede: string; points: [string, string][] };
	sections: SectionId[];
	faqs: (keyof typeof FAQS)[];
	bandTitle: string;
}

const PRICE_LIST = {
	cta: "Get the price list",
	formTitle: "Get the price list",
	formNote: "Prices, payment plan and floor plans, sent by email.",
	submit: "Send me the price list",
	success: "Your price list is on its way. A Sudara advisor will contact you shortly.",
};
const FLOOR_PLANS = {
	cta: "Get the floor plans",
	formTitle: "Get the floor plans",
	formNote: "Floor plans, prices and a video tour, sent by email.",
	submit: "Send me the floor plans",
	success: "Your floor plans are on their way. A Sudara advisor will contact you shortly.",
};

export const HOME: Landing = {
	slug: "",
	crumb: "",
	variant: "home",
	adGroup: "(home)",
	title: "Sudara Residences Phuket | Leasehold Homes in Bangtao",
	description:
		"One to three bedroom leasehold residences 500 metres from Bangtao Beach, managed by the Andara team. See live prices and request the price list.",
	h1: "Leasehold residences in Bangtao, 500 metres from the beach",
	sub: "One to three bedroom homes built by Dr. Allan Zeman's group and managed by the Andara team. {n} of {total} are left, from THB {from}.",
	purpose: "",
	...PRICE_LIST,
	intro: {
		h2: "A low-density estate you can still buy into",
		lede: "Sudara is three six-storey buildings around a 50 metre pool in the middle of Bangtao. Phase 1 is {sold} of {total} sold, and the remaining residences are offered on a registered lease at {pct}% below the freehold price.",
		points: [
			["Sized like homes.", "One bedrooms from 52 sqm, two bedrooms from 80 and three bedrooms at 110."],
			["Yours on the register.", "A 30 year lease, renewable for 30 more, registered at the Land Office in your name."],
			["Looked after by Andara.", "The team behind Andara Resort and Villas runs the estate, the concierge and the optional rental programme."],
			["Nearly built.", "Main construction is expected to complete in Q1 2027, with handover in Q3 2027."],
		],
	},
	sections: ["avail", "own", "inside", "films", "estate", "loc", "income", "team", "build", "buy"],
	faqs: ["why", "own", "freehold", "costs", "income", "reserve", "remote", "finished"],
	bandTitle: "See the price of every residence still available",
};

export const LANDINGS: Landing[] = [
	{
		slug: "phuket-condos-for-sale",
		crumb: "Phuket condos for sale",
		variant: "phuket_condo",
		adGroup: "AG_Phuket_Property",
		title: "Phuket Condos for Sale in Bangtao | Sudara Residences",
		description:
			"New Phuket condos for sale 500 metres from Bangtao Beach. One to three bedrooms, 52 to 117 sqm, leasehold for foreign buyers. See live prices.",
		h1: "Phuket condos for sale, 500 metres from Bangtao Beach",
		sub: "New one to three bedroom condominium residences from 52 to 117 sqm. {n} are still for sale, from THB {from}, with handover expected in Q3 2027.",
		purpose: "",
		...PRICE_LIST,
		intro: {
			h2: "A new Phuket condominium, built at the size of a home",
			lede: "If you are comparing property for sale in Phuket, start with the three things that differ most between projects: how big the condo is, who runs it after handover, and what a foreign buyer actually holds.",
			points: [
				["Size.", "A Sudara one-bedroom condo starts at 52 sqm, a two-bedroom at 80 sqm and a three-bedroom is 110 sqm."],
				["Developer and management.", "Built by Dr. Allan Zeman's group, which opened Andara Resort and Villas in Phuket twenty years ago, and managed by the same Andara team."],
				["Ownership for foreigners.", "The foreign freehold allocation is taken. The condos still for sale are leasehold, registered in your name, at {pct}% below the freehold price."],
				["Off plan, close to finished.", "Main construction is expected to complete in Q1 2027. 45% of the price falls due only at completion and handover."],
				["Near the beach, not on it.", "Bangtao Beach is a 500 metre walk from the gate. Sudara is not a beachfront or sea view building."],
			],
		},
		sections: ["avail", "own", "inside", "films", "estate", "loc", "team", "build", "buy"],
		faqs: ["freehold", "own", "costs", "sell", "finished", "furnished", "remote", "reserve"],
		bandTitle: "See the price of every Phuket condo still for sale at Sudara",
	},
	{
		slug: "thailand-property-for-foreigners",
		crumb: "Thailand property for foreigners",
		variant: "thailand_property",
		adGroup: "AG_Thailand_Property",
		title: "Property in Thailand for Foreigners | Sudara Phuket",
		description:
			"How foreigners buy property in Thailand: freehold quota, registered leasehold and costs, explained with a real condo for sale in Phuket.",
		h1: "Buying property in Thailand as a foreigner, registered in your name",
		sub: "Foreigners cannot own land in Thailand, and condo freehold is capped at 49% of a building. A registered lease is the direct route. At Sudara Phuket it runs 30 years, renewable for 30 more.",
		purpose: "",
		...PRICE_LIST,
		intro: {
			h2: "How foreigners buy a condo in Thailand",
			lede: "There are two ways a foreign buyer can hold a condominium in Thailand in their own name. Which one is open to you depends on the building, not on you.",
			points: [
				["Freehold, inside the foreign quota.", "Foreign buyers can own condo units outright, but only up to 49% of the total unit area of a building. Once that share is sold, no more freehold is available to foreigners there."],
				["Registered leasehold.", "A lease of up to 30 years per term, registered at the Land Office so your rights are recognised by the Thai authorities. This is how the rest of a building is sold to foreign buyers."],
				["What Sudara offers now.", "The freehold share is taken. The {n} residences left are leasehold: 30 years, renewable for 30 more, at {pct}% below the freehold price of the same residence."],
				["What to ask any developer.", "Is the lease registered? Is the renewal written into the contract? Can you sell or transfer it? What are the yearly fees? This page answers each one for Sudara."],
			],
		},
		sections: ["own", "avail", "buy", "inside", "estate", "loc", "team", "build", "films"],
		faqs: ["freehold", "own", "after30", "sell", "costs", "finance", "remote", "reserve"],
		bandTitle: "See what a foreign buyer pays for each residence",
	},
	{
		slug: "phuket-property-investment",
		crumb: "Phuket property investment",
		variant: "invest",
		adGroup: "AG_Investment_Intl",
		title: "Phuket Property Investment | Sudara Residences Bangtao",
		description:
			"Phuket investment property at 13% below the freehold price, with an optional rental programme run by Andara. Costs and terms shown up front.",
		h1: "Phuket property investment, with the numbers shown up front",
		sub: "Leasehold residences in Bangtao at {pct}% below the freehold price, with an optional rental programme run by Andara. No yield is promised: ask for the projection and judge it yourself.",
		purpose: "Investment",
		cta: "Get prices and the projection",
		formTitle: "Get prices and the rental projection",
		formNote: "Price list, payment plan and rental projection, sent by email.",
		submit: "Send me the numbers",
		success: "Your price list and rental projection are on their way. A Sudara advisor will contact you shortly.",
		intro: {
			h2: "What to check before you invest in Thailand property",
			lede: "An investment property abroad is decided by five numbers. Here is each of them for Sudara, before you speak to anyone.",
			points: [
				["Entry price.", "From THB {from}, {pct}% below the freehold price of the same residence."],
				["Cost to hold.", "A common area fee of THB 95 per sqm a month and a one-off sinking fund of THB 700 per sqm. Registration is 1.1%, once."],
				["Rental terms.", "Sudara Rentals, run by Andara, keeps 15% of rental income and pays out every six months. Non-resident owners pay 15% withholding tax. Income is not guaranteed."],
				["Cash schedule.", "THB 200,000 to reserve, 35% on signing, and 45% only at construction completion and handover."],
				["Exit.", "The lease can be sold or transferred, with a 1.1% transfer fee."],
				["Demand.", "Phuket airport handled 8.65 million arrivals in 2024, up 23% on the year before (C9 Hotelworks)."],
			],
		},
		sections: ["avail", "own", "income", "buy", "team", "build", "loc", "estate", "inside", "films"],
		faqs: ["income", "costs", "why", "sell", "after30", "furnished", "finance", "reserve", "finished"],
		bandTitle: "Get the price list and the rental projection",
	},
	{
		slug: "luxury-residences-bangtao",
		crumb: "Luxury residences in Bangtao",
		variant: "live",
		adGroup: "AG_Luxury_Residences",
		title: "Luxury Residences in Bangtao, Phuket | Sudara",
		description:
			"Luxury condo residences in Bangtao, Phuket: two and three bedrooms up to 117 sqm, private gardens and plunge pools, managed by the Andara team.",
		h1: "Luxury residences in Bangtao, by the team behind Andara",
		sub: "One to three bedroom residences up to 117 sqm, some with a private garden or plunge pool, 500 metres from Bangtao Beach.",
		purpose: "Living Here",
		...FLOOR_PLANS,
		intro: {
			h2: "A Bangtao condo built as a residence",
			lede: "Luxury in a Phuket condo comes down to space, quiet and who answers the phone. Sudara was designed by the practice behind Andara Resort and Villas and is managed by the Andara team.",
			points: [
				["Space.", "Two bedroom residences run from 80 to 117 sqm and three bedrooms are 110 sqm, with 2.75 metre ceilings and full-height glass."],
				["Private outdoor space.", "Selected ground-floor residences have their own garden, and some a plunge pool."],
				["Quiet.", "Each residence is its own concrete shell with an air gap to the next, and every car is parked underground."],
				["Low density.", "{total} residences in three six-storey buildings, with 40% of the land left as garden."],
				["Service.", "Concierge and estate management by Andara Resort and Villas, a Michelin Key hotel."],
			],
		},
		sections: ["inside", "avail", "estate", "films", "loc", "own", "team", "build", "buy"],
		faqs: ["furnished", "manage", "freehold", "own", "costs", "finished", "remote", "reserve"],
		bandTitle: "See the floor plan of every residence still available",
	},
	{
		slug: "holiday-home-phuket",
		crumb: "A holiday home in Phuket",
		variant: "holiday_home",
		adGroup: "AG_Holiday_Home",
		title: "Holiday Home in Phuket | Sudara Residences Bangtao",
		description:
			"A holiday home in Phuket that is looked after while you are away. Lock-and-leave residences 500 metres from Bangtao Beach, managed by Andara.",
		h1: "A holiday home in Phuket, looked after while you are away",
		sub: "Lock-and-leave residences 500 metres from Bangtao Beach, managed by the Andara team. Stay when you like, rent it out when you do not, or simply leave it closed.",
		purpose: "Holiday Home",
		...FLOOR_PLANS,
		intro: {
			h2: "A second home in Thailand without the upkeep",
			lede: "The hard part of a holiday home abroad is the eleven months you are not there. At Sudara the people who run Andara Resort and Villas look after the estate and, if you want, the residence itself.",
			points: [
				["Lock and leave.", "Optional in-residence management starts at about THB 5,500 a month. The concierge arranges cars, bookings and whatever you need before you land."],
				["Your dates come first.", "If you join the rental programme you still stay yourself, with about 30 days' notice. Renting is optional."],
				["Room for the family.", "Residences from 52 to 117 sqm, a kids club, a kids pool and car-free paths."],
				["Easy to reach.", "Thirty minutes from Phuket International Airport and a 500 metre walk to Bangtao Beach."],
				["Bought from home.", "A live video tour, DocuSign and a bank transfer. You do not need to fly in to reserve."],
			],
		},
		sections: ["inside", "avail", "estate", "loc", "income", "films", "own", "team", "build", "buy"],
		faqs: ["manage", "income", "furnished", "own", "costs", "remote", "finished", "reserve"],
		bandTitle: "See the floor plans and prices of your holiday home",
	},
	{
		slug: "retire-in-phuket",
		crumb: "Retire in Phuket",
		variant: "retire",
		adGroup: "AG_Holiday_Home (retirement keywords)",
		title: "Retire in Phuket | Residences in Bangtao by Sudara",
		description:
			"Retire in Phuket in a home built for living all year: 52 to 117 sqm, a hospital clinic five minutes away, managed by the Andara team.",
		h1: "Retire in Phuket, in a home built for living all year",
		sub: "Residences from 52 to 117 sqm in the middle of Bangtao, with a hospital clinic five minutes away and the Andara team looking after the estate.",
		purpose: "Living Here",
		...FLOOR_PLANS,
		intro: {
			h2: "What matters when you move to Phuket for good",
			lede: "A home for retirement in Thailand is judged differently from a holiday condo. These are the things residents ask about first.",
			points: [
				["Healthcare nearby.", "A Bangkok Hospital clinic is five minutes away."],
				["Space to live in.", "Real storage, a full kitchen, 2.75 metre ceilings and residences up to 117 sqm."],
				["Quiet.", "Each residence is its own concrete shell with an air gap to the next, and cars stay underground."],
				["Known running costs.", "A common area fee of THB 95 per sqm a month. For an 80 sqm two-bedroom that is THB 7,600 a month."],
				["Daily life on foot or a short drive.", "The beach is a 500 metre walk. Boat Avenue, Porto de Phuket and Laguna Golf Club are six to seven minutes away."],
				["This page covers the home, not the visa.", "Ask your advisor about long-stay visa options for Thailand."],
			],
		},
		sections: ["inside", "avail", "loc", "estate", "own", "films", "team", "build", "buy"],
		faqs: ["manage", "own", "after30", "costs", "furnished", "finished", "sell", "reserve"],
		bandTitle: "See the floor plans and prices",
	},
];

export const NAV = [
	{ href: "/pricing", label: "Prices" },
	{ href: "/leasehold", label: "Why leasehold" },
];
