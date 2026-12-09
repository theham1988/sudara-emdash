# Sudara Phuket lead-generation site

The site for `invest.sudaraphuket.com`: a home page, a live price list, the case for leasehold, and one landing page per Google Ads keyword theme. Every page carries the same enquiry form, which posts to the SATI Lead Gateway.

Staging: https://sudara-emdash.hamza-06b.workers.dev (kept out of Google, no GTM).

## Pages

| Path | What it is | Google Ads ad group |
|---|---|---|
| `/` | Home | |
| `/pricing` | Every residence still available, with the costs on top | |
| `/leasehold` | Why leasehold is worth it, freehold compared | |
| `/phuket-condos-for-sale` | Landing page | AG_Phuket_Property |
| `/thailand-property-for-foreigners` | Landing page | AG_Thailand_Property |
| `/phuket-property-investment` | Landing page | AG_Investment_Intl |
| `/luxury-residences-bangtao` | Landing page | AG_Luxury_Residences |
| `/holiday-home-phuket` | Landing page | AG_Holiday_Home |
| `/retire-in-phuket` | Landing page | retirement keywords |

`/invest-sati` and `/live-sati` (the earlier single-page versions) redirect to the new pages.

## Where things live

- `src/site/content.ts` holds all the copy: the landing pages, the FAQ answers, image and video addresses. **To add a page for a new keyword theme, add one object to `LANDINGS`.** It is live at `/<slug>` and appears in the footer and the sitemap.
- `src/site/catalogue.ts` reads Sudara's live price list (`sales.sudaraphuket.com/api/pricing/public/catalogue`) on the server, keeps it for ten minutes, and falls back to `catalogue.snapshot.json` if the call fails. Prices, counts and the leasehold discount on every page come from here. Nothing is typed in by hand.
- `src/site/components/` holds the layout, the form, the hero and the shared sections.
- `src/site/client.js` runs the form: validation, reCAPTCHA, UTM and click id capture, the post to the gateway, and the `dataLayer` events GTM listens for (`lp_view`, `form_start`, `form_step`, `generate_lead`, `cta_click`, `unit_click`, `video_play`).
- `src/pages/` holds the routes. `pricing.astro` and `leasehold.astro` are written out in full; the rest are built from `content.ts`.

## Rules for the copy

- Leasehold only. Freehold appears as the comparison price, never as something for sale.
- No yield or return figure. Rental income is "not guaranteed"; the page offers the rental projection on request.
- Lease terms, fees and dates come from Sudara's proposal FAQ (November 2026). Update `SITE.factsAsAt` in `content.ts` when they change.
- No em dashes or smart quotes.

## Before it can take leads on a new address

1. The SATI Lead Gateway must list the address under `origins` for the form id `sudara_invest`.
2. The reCAPTCHA Enterprise key must allow the domain.
3. GTM (`GTM-MZSVLZCD`) loads on any address that is not `*.workers.dev` or `localhost`.

## Local development

```bash
corepack pnpm install
corepack pnpm dev
```

The site is at http://localhost:4321. The EmDash admin is at http://localhost:4321/_emdash/admin.

## Deploying

```bash
corepack pnpm run deploy
```

Deploys the Worker `sudara-emdash` with its own D1 database and R2 bucket (see `wrangler.jsonc`).
